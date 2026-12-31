import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  FiCheck,
  FiX,
  FiExternalLink,
  FiClock,
  FiFileText,
  FiCheckSquare,
  FiDollarSign,
  FiRefreshCw,
  FiPrinter,
  FiShield,
} from 'react-icons/fi';
import ModulePageCard from '../../../components/layout/ModulePageLayout';
import ModuleToolbar, {
  ModuleToolbarSearch,
  ModuleToolbarActions,
} from '../../../components/layout/ModuleToolbar';
import DataGrid from '../../../components/table/DataGrid';
import { createAvatarColumn, createActionsColumn } from '../../../components/table/grid.columns';
import Button from '../../../components/ui/Button';
import Badge from '../../../components/ui/Badge';
import Modal from '../../../components/ui/Modal';
import SearchInput from '../../../components/ui/SearchInput';
import { apiGet, apiPost } from '../../../api/apiClient';
import toastService from '../../../services/toast/toast.service';
import alertService from '../../../services/alert/alert.service';
import {
  formatMoney,
  formatPaymentMode,
  formatFeeDate,
  formatFeeTime,
  isPlaceholderProofUrl,
  resolveProofDocumentUrl,
} from '../config/feesConstants';

const centerCell = 'crm-grid-cell crm-grid-cell--center';
const centerHeader = 'crm-grid-header-cell crm-grid-header-cell--center';

function studentFullName(row) {
  return [row?.student?.firstName, row?.student?.lastName].filter(Boolean).join(' ') || 'Student';
}

function proofStatusTone(status) {
  if (status === 'APPROVED') return 'success';
  if (status === 'REJECTED') return 'danger';
  return 'warning';
}

export default function PaymentProofsTab({ onPaymentProcessed }) {
  const [proofs, setProofs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [reviewingId, setReviewingId] = useState(null);

  // Slip Preview Modal
  const [previewProof, setPreviewProof] = useState(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Reject Reason Modal
  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const loadProofs = useCallback(async () => {
    try {
      setLoading(true);
      const res = await apiGet('/payment-proofs');
      setProofs(res?.data || []);
    } catch {
      toastService.error('Failed to load payment proofs');
      setProofs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProofs();
  }, [loadProofs]);

  const handleOpenSlip = useCallback((proof) => {
    setImgFailed(false);
    setPreviewProof(proof);
  }, []);

  const handleApprove = useCallback(async (proof) => {
    const ok = await alertService.confirm({
      title: 'Approve Payment Proof',
      text: `Confirm receipt of ${formatMoney(proof.amount, proof.invoice?.currency)} for ${studentFullName(proof)}? This will record the payment and post a credit to the ledger.`,
      confirmButtonText: 'Yes, Approve & Record',
    });
    if (!ok) return;

    try {
      setReviewingId(proof.id);
      const res = await apiPost(`/payment-proofs/${proof.id}/review`, {
        status: 'APPROVED',
        reviewNotes: 'Verified bank transfer proof',
      });
      toastService.success('Payment proof approved and receipt generated');
      onPaymentProcessed?.(res?.data?.receipt);
      setPreviewProof(null);
      loadProofs();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Approval failed');
    } finally {
      setReviewingId(null);
    }
  }, [loadProofs, onPaymentProcessed]);

  const handleRejectSubmit = async (e) => {
    e.preventDefault();
    if (!rejectTarget || !rejectReason.trim()) {
      toastService.warning('Please enter a reason for rejection');
      return;
    }

    try {
      setReviewingId(rejectTarget.id);
      await apiPost(`/payment-proofs/${rejectTarget.id}/review`, {
        status: 'REJECTED',
        reviewNotes: rejectReason.trim(),
      });
      toastService.info('Payment proof marked as rejected');
      setRejectTarget(null);
      setRejectReason('');
      setPreviewProof(null);
      loadProofs();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Rejection failed');
    } finally {
      setReviewingId(null);
    }
  };

  // Summary Metrics
  const totalCount = proofs.length;
  const pendingCount = useMemo(() => proofs.filter((p) => p.status === 'PENDING').length, [proofs]);
  const approvedCount = useMemo(() => proofs.filter((p) => p.status === 'APPROVED').length, [proofs]);
  const rejectedCount = useMemo(() => proofs.filter((p) => p.status === 'REJECTED').length, [proofs]);
  const approvedAmount = useMemo(
    () => proofs.filter((p) => p.status === 'APPROVED').reduce((sum, p) => sum + Number(p.amount || 0), 0),
    [proofs],
  );

  const statItems = useMemo(() => [
    {
      key: 'total',
      label: 'Total Uploaded',
      value: totalCount,
      filterValue: null,
      icon: FiFileText,
      tone: 'neutral',
    },
    {
      key: 'pending',
      label: 'Pending Review',
      value: pendingCount,
      filterValue: 'PENDING',
      icon: FiClock,
      tone: 'warning',
    },
    {
      key: 'approved',
      label: 'Approved',
      value: approvedCount,
      filterValue: 'APPROVED',
      icon: FiCheck,
      tone: 'success',
    },
    {
      key: 'rejected',
      label: 'Rejected',
      value: rejectedCount,
      filterValue: 'REJECTED',
      icon: FiX,
      tone: 'danger',
    },
    {
      key: 'verified_inflow',
      label: 'Verified Inflow',
      value: formatMoney(approvedAmount),
      filterValue: 'APPROVED',
      icon: FiDollarSign,
      tone: 'primary',
      share: false,
      subtext: 'Credited to Ledger',
      subtextTone: 'bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300',
    },
  ], [totalCount, pendingCount, approvedCount, rejectedCount, approvedAmount]);

  const filteredProofs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return proofs.filter((p) => {
      if (statusFilter && p.status !== statusFilter) return false;
      if (!q) return true;
      const sName = studentFullName(p).toLowerCase();
      const sCode = (p.student?.studentCode || '').toLowerCase();
      const invNo = (p.invoice?.invoiceNo || '').toLowerCase();
      const txnRef = (p.transactionRef || '').toLowerCase();
      const mode = formatPaymentMode(p.paymentMode).toLowerCase();
      return (
        sName.includes(q) ||
        sCode.includes(q) ||
        invNo.includes(q) ||
        txnRef.includes(q) ||
        mode.includes(q)
      );
    });
  }, [proofs, statusFilter, searchQuery]);

  const columns = useMemo(() => [
    createAvatarColumn({
      nameGetter: studentFullName,
      width: 50,
      headerClass: centerHeader,
      cellClass: `${centerCell} crm-grid-avatar-cell`,
    }),
    {
      colId: 'student',
      headerName: 'Student',
      minWidth: 135,
      flex: 1,
      valueGetter: (p) => studentFullName(p.data),
      cellRenderer: (p) => (
        <span className="font-semibold text-text truncate" title={studentFullName(p.data)}>
          {studentFullName(p.data)}
        </span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      colId: 'studentCode',
      headerName: 'Code',
      width: 118,
      valueGetter: (p) => p.data?.student?.studentCode || '—',
      cellRenderer: (p) => (
        <span className="font-mono text-[11px] text-text-muted tabular-nums">
          {p.data?.student?.studentCode || '—'}
        </span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      colId: 'invoiceRef',
      headerName: 'Invoice Ref',
      width: 126,
      valueGetter: (p) => p.data?.invoice?.invoiceNo || 'Direct Payment',
      cellRenderer: (p) => (
        p.data?.invoice?.invoiceNo ? (
          <span className="font-mono text-[11px] font-semibold text-text tabular-nums">
            {p.data.invoice.invoiceNo}
          </span>
        ) : (
          <span className="text-[11px] text-text-muted italic">Direct</span>
        )
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 92,
      valueGetter: (p) => formatMoney(p.data?.amount, p.data?.invoice?.currency),
      cellClass: `${centerCell} font-bold tabular-nums text-text`,
      headerClass: centerHeader,
    },
    {
      field: 'paymentMode',
      headerName: 'Mode',
      width: 105,
      valueGetter: (p) => formatPaymentMode(p.data?.paymentMode),
      cellRenderer: (p) => (
        <span className="text-xs font-medium text-text">{formatPaymentMode(p.data?.paymentMode)}</span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'transactionRef',
      headerName: 'UTR / Ref',
      width: 122,
      cellRenderer: (p) => (
        <span className="font-mono text-[11px] text-text-muted truncate" title={p.value || ''}>
          {p.value || '—'}
        </span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      colId: 'proofDocument',
      headerName: 'Slip',
      width: 100,
      sortable: false,
      cellRenderer: (p) => (
        <div className="flex items-center justify-center w-full">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenSlip(p.data);
            }}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold
              bg-primary-50 text-primary-700 hover:bg-primary-100
              dark:bg-primary-950/50 dark:text-primary-300 dark:hover:bg-primary-900/60
              border border-primary-200/70 dark:border-primary-800/50 transition-colors cursor-pointer"
          >
            <FiFileText className="w-3 h-3" />
            View Slip
          </button>
        </div>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'createdAt',
      headerName: 'Submitted',
      width: 106,
      valueGetter: (p) => formatFeeDate(p.data?.createdAt),
      cellClass: `${centerCell} text-text-muted tabular-nums text-[11px]`,
      headerClass: centerHeader,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 98,
      cellRenderer: (p) => (
        <div className="flex items-center justify-center w-full">
          <Badge color={proofStatusTone(p.value)}>{p.value}</Badge>
        </div>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    createActionsColumn({
      width: 138,
      pinned: null,
      headerClass: centerHeader,
      cellClass: `${centerCell} crm-grid-actions-cell`,
      cellRenderer: ({ data }) => {
        if (!data) return null;
        if (data.status === 'PENDING') {
          return (
            <div className="flex items-center justify-center gap-1.5">
              <Button
                size="xs"
                variant="outline"
                className="text-rose-600 border-rose-200 dark:border-rose-800 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                onClick={(e) => {
                  e.stopPropagation();
                  setRejectTarget(data);
                  setRejectReason('');
                }}
                disabled={reviewingId === data.id}
              >
                <FiX /> Reject
              </Button>
              <Button
                size="xs"
                variant="primary"
                onClick={(e) => {
                  e.stopPropagation();
                  handleApprove(data);
                }}
                loading={reviewingId === data.id}
              >
                <FiCheck /> Approve
              </Button>
            </div>
          );
        }
        return (
          <span className="text-[11px] font-medium text-text-muted truncate">
            Reviewed by {data.reviewedBy?.firstName || 'Staff'}
          </span>
        );
      },
    }),
  ], [handleApprove, handleOpenSlip, reviewingId]);

  const previewUrl = previewProof ? resolveProofDocumentUrl(previewProof.proofDocumentUrl) : '';
  const isPlaceholder = previewProof ? isPlaceholderProofUrl(previewProof.proofDocumentUrl) : false;
  const isPdf = Boolean(previewUrl && /\.pdf($|\?)/i.test(previewUrl));

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
      <ModulePageCard.Stats
        items={statItems}
        activeFilter={statusFilter}
        onSelect={setStatusFilter}
        loading={loading && proofs.length === 0}
        ariaLabel="Payment proof status filters"
        layout="grid"
      />

      <ModulePageCard.Toolbar>
        <ModuleToolbar>
          <ModuleToolbarSearch>
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student, invoice no, or UTR..."
              size="sm"
            />
          </ModuleToolbarSearch>

          <ModuleToolbarActions>
            <div className="flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/60 p-1 rounded-lg border border-border">
              {[
                { id: null, label: 'All', count: totalCount },
                { id: 'PENDING', label: 'Pending', count: pendingCount },
                { id: 'APPROVED', label: 'Approved', count: approvedCount },
                { id: 'REJECTED', label: 'Rejected', count: rejectedCount },
              ].map(({ id, label, count }) => {
                const active = statusFilter === id;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStatusFilter(id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-all ${
                      active
                        ? 'bg-card-bg text-primary-600 dark:text-primary-300 shadow-xs font-bold'
                        : 'text-text-muted hover:text-text'
                    }`}
                  >
                    <span>{label}</span>
                    <span className="text-[10px] px-1.5 rounded-full font-bold bg-slate-200/80 dark:bg-slate-800 text-text-muted">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <Button
              size="sm"
              variant="outline"
              icon={FiRefreshCw}
              onClick={loadProofs}
              loading={loading}
            >
              Refresh
            </Button>
          </ModuleToolbarActions>
        </ModuleToolbar>
      </ModulePageCard.Toolbar>

      <ModulePageCard.Table className="flex-1 min-h-0">
        <DataGrid
          columns={columns}
          rowData={filteredProofs}
          loading={loading}
          pagination
          paginationPageSize={25}
          paginationPageSizeOptions={[10, 25, 50, 100]}
          onRowClick={handleOpenSlip}
          height="100%"
          emptyTitle={
            searchQuery
              ? 'No matching payment proofs found'
              : statusFilter
              ? `No ${statusFilter.toLowerCase()} payment proofs`
              : 'No payment proofs in this queue'
          }
          emptyDescription={
            searchQuery
              ? 'Try refining your search terms or clearing filters.'
              : 'Offline payment slips uploaded by students or staff will appear here for verification.'
          }
          emptyActionLabel={searchQuery ? 'Clear Search' : undefined}
          onEmptyAction={searchQuery ? () => setSearchQuery('') : undefined}
          getRowId={(p) => p.data.id}
        />
      </ModulePageCard.Table>

      {/* ── Slip Preview & Verification Modal ── */}
      <Modal
        open={Boolean(previewProof)}
        onClose={() => setPreviewProof(null)}
        title="Payment Proof & Slip Verification"
        subtitle={previewProof ? `${studentFullName(previewProof)} · ${previewProof.transactionRef}` : undefined}
        size="lg"
        footer={
          previewProof && (
            <div className="flex flex-wrap items-center justify-between gap-2 w-full">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" icon={FiPrinter} onClick={() => window.print()}>
                  Print Voucher
                </Button>
                {!isPlaceholder && previewUrl && (
                  <a
                    href={previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-border text-text hover:bg-row-hover transition-colors"
                  >
                    <FiExternalLink className="w-3.5 h-3.5" />
                    Open Original File
                  </a>
                )}
              </div>
              <div className="flex items-center gap-2">
                {previewProof.status === 'PENDING' && (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-rose-600 border-rose-200 dark:border-rose-800"
                      onClick={() => {
                        setRejectTarget(previewProof);
                        setRejectReason('');
                      }}
                    >
                      <FiX /> Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleApprove(previewProof)}
                      loading={reviewingId === previewProof.id}
                    >
                      <FiCheck /> Approve &amp; Credit
                    </Button>
                  </>
                )}
                <Button variant="ghost" size="sm" onClick={() => setPreviewProof(null)}>
                  Close
                </Button>
              </div>
            </div>
          )
        }
      >
        {previewProof && (
          <div className="space-y-4">
            {/* Metadata Header Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-page/60 border border-border text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-text-muted block">Student</span>
                <span className="font-semibold text-text block mt-0.5">{studentFullName(previewProof)}</span>
                <span className="font-mono text-[10.5px] text-text-muted">{previewProof.student?.studentCode || 'N/A'}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-text-muted block">Invoice &amp; Amount</span>
                <span className="font-bold text-text text-sm tabular-nums block mt-0.5">
                  {formatMoney(previewProof.amount, previewProof.invoice?.currency)}
                </span>
                <span className="font-mono text-[10.5px] text-text-muted">
                  {previewProof.invoice?.invoiceNo || 'Direct Payment'}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-text-muted block">Mode &amp; UTR</span>
                <span className="font-semibold text-text block mt-0.5">{formatPaymentMode(previewProof.paymentMode)}</span>
                <span className="font-mono text-[10.5px] text-text-muted">{previewProof.transactionRef}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-text-muted block">Verification Status</span>
                <div className="mt-1">
                  <Badge color={proofStatusTone(previewProof.status)}>{previewProof.status}</Badge>
                </div>
                <span className="text-[10px] text-text-muted block mt-1">
                  {formatFeeDate(previewProof.createdAt)} · {formatFeeTime(previewProof.createdAt)}
                </span>
              </div>
            </div>

            {/* Document Preview OR Clean Digital Voucher Fallback */}
            {!isPlaceholder && !imgFailed && previewUrl ? (
              <div className="rounded-xl border border-border bg-page/40 p-3 flex flex-col items-center justify-center min-h-[280px]">
                {isPdf ? (
                  <iframe
                    src={previewUrl}
                    title="Payment Slip PDF"
                    className="w-full h-[380px] rounded-lg border border-border bg-white"
                  />
                ) : (
                  <img
                    src={previewUrl}
                    alt={`Payment slip ${previewProof.transactionRef}`}
                    onError={() => setImgFailed(true)}
                    className="max-h-[400px] w-auto object-contain rounded-lg shadow-xs border border-border"
                  />
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-card-bg p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                      <FiShield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text">Digital Payment Verification Slip</h4>
                      <p className="text-[11px] text-text-muted">
                        Official bank transfer / UTR record logged in Accounts &amp; Finance
                      </p>
                    </div>
                  </div>
                  <Badge color={proofStatusTone(previewProof.status)}>{previewProof.status}</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-page/50 border border-border space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-text-muted">Transaction Ref / UTR</span>
                      <span className="font-mono font-bold text-text">{previewProof.transactionRef}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Payment Mode</span>
                      <span className="font-semibold text-text">{formatPaymentMode(previewProof.paymentMode)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Submitted On</span>
                      <span className="font-medium text-text">
                        {formatFeeDate(previewProof.createdAt)} {formatFeeTime(previewProof.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-page/50 border border-border space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-text-muted">Amount Declared</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {formatMoney(previewProof.amount, previewProof.invoice?.currency)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Reviewed By</span>
                      <span className="font-semibold text-text">
                        {previewProof.reviewedBy
                          ? `${previewProof.reviewedBy.firstName} ${previewProof.reviewedBy.lastName || ''}`.trim()
                          : 'Awaiting Verification'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Notes</span>
                      <span className="font-medium text-text truncate max-w-[190px]" title={previewProof.notes || ''}>
                        {previewProof.notes || '—'}
                      </span>
                    </div>
                  </div>
                </div>

                {previewProof.reviewNotes && (
                  <div className="p-2.5 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/50 text-xs text-emerald-800 dark:text-emerald-300">
                    <strong>Review Note:</strong> {previewProof.reviewNotes}
                  </div>
                )}

                <p className="text-[11px] text-text-muted flex items-center gap-1.5">
                  <FiCheckSquare className="w-3.5 h-3.5 text-primary-500 shrink-0" />
                  {isPlaceholder
                    ? `Reference link (${previewProof.proofDocumentUrl}) is a sample placeholder record — digital slip details above are verified.`
                    : `Attachment URL (${previewProof.proofDocumentUrl}) could not be rendered directly as an image — full digital record shown above.`}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* ── Reject Reason Modal ── */}
      <Modal
        open={Boolean(rejectTarget)}
        onClose={() => setRejectTarget(null)}
        title="Reject Payment Proof"
        subtitle={rejectTarget ? `${studentFullName(rejectTarget)} · ${rejectTarget.transactionRef}` : undefined}
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2 w-full">
            <Button variant="ghost" size="sm" onClick={() => setRejectTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="bg-rose-600 hover:bg-rose-700 text-white"
              loading={Boolean(rejectTarget && reviewingId === rejectTarget.id)}
              onClick={handleRejectSubmit}
            >
              Confirm Rejection
            </Button>
          </div>
        }
      >
        <form onSubmit={handleRejectSubmit} className="space-y-3 text-xs">
          <label className="block font-semibold text-text">
            Reason for rejecting this payment proof *
          </label>
          <textarea
            rows={3}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="e.g. UTR mismatch or screenshot unclear..."
            className="w-full px-3 py-2 rounded-lg border border-border bg-card-bg text-text text-xs focus:outline-hidden focus:ring-1 focus:ring-primary-500"
            required
          />
        </form>
      </Modal>
    </div>
  );
}
