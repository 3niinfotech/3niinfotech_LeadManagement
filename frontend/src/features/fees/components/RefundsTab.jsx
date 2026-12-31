import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  FiPlus,
  FiCheck,
  FiX,
  FiDollarSign,
  FiRotateCcw,
  FiClock,
  FiRefreshCw,
  FiCheckCircle,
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
import Input from '../../../components/ui/Input';
import SearchInput from '../../../components/ui/SearchInput';
import { apiGet, apiPost } from '../../../api/apiClient';
import toastService from '../../../services/toast/toast.service';
import alertService from '../../../services/alert/alert.service';
import { formatMoney, formatPaymentMode, formatFeeDate } from '../config/feesConstants';

const centerCell = 'crm-grid-cell crm-grid-cell--center';
const centerHeader = 'crm-grid-header-cell crm-grid-header-cell--center';

function studentFullName(row) {
  return [row?.student?.firstName, row?.student?.lastName].filter(Boolean).join(' ') || 'Student';
}

function refundStatusTone(status) {
  if (status === 'PAID') return 'success';
  if (status === 'APPROVED') return 'info';
  if (status === 'REJECTED') return 'danger';
  return 'warning';
}

export default function RefundsTab() {
  const [refunds, setRefunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Disbursement Modal
  const [disburseTarget, setDisburseTarget] = useState(null);
  const [disburseTxRef, setDisburseTxRef] = useState('');

  // Form states
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [studentInvoices, setStudentInvoices] = useState([]);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState('');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [refundMethod, setRefundMethod] = useState('BANK_TRANSFER');

  const loadRefunds = useCallback(async () => {
    try {
      setLoading(true);
      const res = await apiGet('/refunds');
      setRefunds(res?.data || []);
    } catch {
      setRefunds([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRefunds();
  }, [loadRefunds]);

  useEffect(() => {
    if (createOpen) {
      apiGet('/students', { limit: 100 })
        .then((res) => setStudents(res?.data || []))
        .catch(() => setStudents([]));
    }
  }, [createOpen]);

  useEffect(() => {
    if (selectedStudentId) {
      apiGet('/invoices', { studentId: selectedStudentId, limit: 50 })
        .then((res) => {
          const invs = res?.data || [];
          setStudentInvoices(invs);
          if (invs.length > 0) setSelectedInvoiceId(invs[0].id);
        })
        .catch(() => setStudentInvoices([]));
    } else {
      setStudentInvoices([]);
      setSelectedInvoiceId('');
    }
  }, [selectedStudentId]);

  const handleRequestRefund = async (e) => {
    e.preventDefault();
    if (!selectedStudentId) {
      toastService.warning('Please select a student');
      return;
    }
    const numAmount = Number(amount);
    if (Number.isNaN(numAmount) || numAmount <= 0) {
      toastService.warning('Enter a valid refund amount');
      return;
    }
    if (!reason.trim()) {
      toastService.warning('Please provide a reason for the refund');
      return;
    }

    try {
      setSubmitting(true);
      await apiPost('/refunds', {
        studentId: selectedStudentId,
        invoiceId: selectedInvoiceId || undefined,
        amount: numAmount,
        reason: reason.trim(),
        refundMethod,
      });
      toastService.success('Refund requested successfully');
      setCreateOpen(false);
      setSelectedStudentId('');
      setAmount('');
      setReason('');
      loadRefunds();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Failed to submit refund');
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = useCallback(async (refund) => {
    const ok = await alertService.confirm({
      title: 'Approve Refund Request',
      text: `Approve refund of ${formatMoney(refund.amount, refund.invoice?.currency)} for ${studentFullName(refund)}?`,
      confirmButtonText: 'Yes, Approve',
    });
    if (!ok) return;

    try {
      await apiPost(`/refunds/${refund.id}/approve`, {});
      toastService.success('Refund approved. Ready for disbursement.');
      loadRefunds();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Approval failed');
    }
  }, [loadRefunds]);

  const handleDisburseSubmit = async (e) => {
    e.preventDefault();
    if (!disburseTarget || !disburseTxRef.trim()) {
      toastService.warning('Transaction / UTR reference is required');
      return;
    }

    try {
      setSubmitting(true);
      await apiPost(`/refunds/${disburseTarget.id}/disburse`, {
        refundTxRef: disburseTxRef.trim(),
        refundMethod: disburseTarget.refundMethod || 'BANK_TRANSFER',
      });
      toastService.success('Refund disbursed and posted as debit to the ledger');
      setDisburseTarget(null);
      setDisburseTxRef('');
      loadRefunds();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Disbursement failed');
    } finally {
      setSubmitting(false);
    }
  };

  const totalCount = refunds.length;
  const pendingCount = useMemo(() => refunds.filter((r) => r.status === 'PENDING').length, [refunds]);
  const approvedCount = useMemo(() => refunds.filter((r) => r.status === 'APPROVED').length, [refunds]);
  const paidCount = useMemo(() => refunds.filter((r) => r.status === 'PAID').length, [refunds]);
  const rejectedCount = useMemo(() => refunds.filter((r) => r.status === 'REJECTED').length, [refunds]);
  const paidAmount = useMemo(
    () => refunds.filter((r) => r.status === 'PAID').reduce((sum, r) => sum + Number(r.amount || 0), 0),
    [refunds],
  );

  const statItems = useMemo(() => [
    { key: 'total', label: 'Total Requests', value: totalCount, filterValue: null, icon: FiRotateCcw, tone: 'neutral' },
    { key: 'pending', label: 'Pending Review', value: pendingCount, filterValue: 'PENDING', icon: FiClock, tone: 'warning' },
    { key: 'approved', label: 'Approved', value: approvedCount, filterValue: 'APPROVED', icon: FiCheckCircle, tone: 'info' },
    { key: 'paid', label: 'Disbursed', value: paidCount, filterValue: 'PAID', icon: FiDollarSign, tone: 'success' },
    { key: 'rejected', label: 'Rejected', value: rejectedCount, filterValue: 'REJECTED', icon: FiX, tone: 'danger' },
    {
      key: 'paid_metric',
      label: 'Total Disbursed',
      value: formatMoney(paidAmount),
      filterValue: 'PAID',
      icon: FiDollarSign,
      tone: 'primary',
      share: false,
    },
  ], [totalCount, pendingCount, approvedCount, paidCount, rejectedCount, paidAmount]);

  const filteredRefunds = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return refunds.filter((r) => {
      if (statusFilter && r.status !== statusFilter) return false;
      if (!q) return true;
      const sName = studentFullName(r).toLowerCase();
      const sCode = (r.student?.studentCode || '').toLowerCase();
      const refNo = (r.refundNo || '').toLowerCase();
      const invNo = (r.invoice?.invoiceNo || '').toLowerCase();
      const reasonText = (r.reason || '').toLowerCase();
      return (
        sName.includes(q) ||
        sCode.includes(q) ||
        refNo.includes(q) ||
        invNo.includes(q) ||
        reasonText.includes(q)
      );
    });
  }, [refunds, statusFilter, searchQuery]);

  const columns = useMemo(() => [
    {
      field: 'refundNo',
      headerName: 'Refund No',
      width: 140,
      cellRenderer: (p) => (
        <span className="font-mono text-[11px] font-semibold text-text tabular-nums">{p.value || '—'}</span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    createAvatarColumn({
      nameGetter: studentFullName,
      width: 48,
      headerClass: centerHeader,
      cellClass: `${centerCell} crm-grid-avatar-cell`,
    }),
    {
      colId: 'student',
      headerName: 'Student',
      minWidth: 140,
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
      colId: 'invoiceLink',
      headerName: 'Invoice Ref',
      width: 132,
      valueGetter: (p) => p.data?.invoice?.invoiceNo || 'General',
      cellRenderer: (p) => (
        p.data?.invoice?.invoiceNo ? (
          <span className="font-mono text-[11px] font-semibold text-text">{p.data.invoice.invoiceNo}</span>
        ) : (
          <span className="text-[11px] italic text-text-muted">General</span>
        )
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 105,
      valueGetter: (p) => `-${formatMoney(p.data?.amount, p.data?.invoice?.currency)}`,
      cellClass: `${centerCell} font-bold tabular-nums text-rose-600 dark:text-rose-400`,
      headerClass: centerHeader,
    },
    {
      field: 'refundMethod',
      headerName: 'Method',
      width: 112,
      valueGetter: (p) => formatPaymentMode(p.data?.refundMethod),
      cellClass: `${centerCell} text-xs font-medium text-text`,
      headerClass: centerHeader,
    },
    {
      field: 'reason',
      headerName: 'Reason',
      minWidth: 170,
      flex: 1.2,
      cellRenderer: (p) => (
        <span className="text-text-secondary truncate" title={p.value || ''}>{p.value || '—'}</span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'createdAt',
      headerName: 'Requested',
      width: 105,
      valueFormatter: (p) => formatFeeDate(p.value),
      cellClass: `${centerCell} text-text-muted tabular-nums text-[11px]`,
      headerClass: centerHeader,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 96,
      cellRenderer: (p) => (
        <div className="flex items-center justify-center w-full">
          <Badge color={refundStatusTone(p.value)}>{p.value}</Badge>
        </div>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    createActionsColumn({
      width: 145,
      pinned: null,
      headerClass: centerHeader,
      cellClass: `${centerCell} crm-grid-actions-cell`,
      cellRenderer: ({ data }) => {
        if (!data) return null;
        if (data.status === 'PENDING') {
          return (
            <Button size="xs" variant="primary" icon={FiCheck} onClick={() => handleApprove(data)}>
              Approve
            </Button>
          );
        }
        if (data.status === 'APPROVED') {
          return (
            <Button
              size="xs"
              variant="primary"
              icon={FiDollarSign}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={() => {
                setDisburseTarget(data);
                setDisburseTxRef('');
              }}
            >
              Disburse
            </Button>
          );
        }
        return (
          <span className="font-mono text-[10.5px] text-emerald-600 dark:text-emerald-400 truncate" title={data.refundTxRef || ''}>
            Txn: {data.refundTxRef || 'Settled'}
          </span>
        );
      },
    }),
  ], [handleApprove]);

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
      <ModulePageCard.Stats
        items={statItems}
        activeFilter={statusFilter}
        onSelect={setStatusFilter}
        loading={loading && refunds.length === 0}
        ariaLabel="Refund status filters"
        layout="grid"
      />

      <ModulePageCard.Toolbar>
        <ModuleToolbar>
          <ModuleToolbarSearch>
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student, refund no, or reason..."
              size="sm"
            />
          </ModuleToolbarSearch>

          <ModuleToolbarActions>
            <div className="flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/60 p-1 rounded-lg border border-border">
              {[
                { id: null, label: 'All', count: totalCount },
                { id: 'PENDING', label: 'Pending', count: pendingCount },
                { id: 'APPROVED', label: 'Approved', count: approvedCount },
                { id: 'PAID', label: 'Paid', count: paidCount },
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

            <Button size="sm" variant="outline" icon={FiRefreshCw} onClick={loadRefunds} loading={loading}>
              Refresh
            </Button>

            <Button size="sm" variant="primary" icon={FiPlus} onClick={() => setCreateOpen(true)}>
              Request Refund
            </Button>
          </ModuleToolbarActions>
        </ModuleToolbar>
      </ModulePageCard.Toolbar>

      <ModulePageCard.Table className="flex-1 min-h-0">
        <DataGrid
          columns={columns}
          rowData={filteredRefunds}
          loading={loading}
          pagination
          paginationPageSize={25}
          paginationPageSizeOptions={[10, 25, 50, 100]}
          height="100%"
          emptyTitle={
            searchQuery
              ? 'No matching refund requests found'
              : statusFilter
              ? `No ${statusFilter.toLowerCase()} refunds`
              : 'No refund records found'
          }
          emptyDescription={
            searchQuery
              ? 'Try refining your search terms or clearing filters.'
              : 'Fee refund requests and settlements will appear here.'
          }
          emptyActionLabel="+ Request Refund"
          onEmptyAction={() => setCreateOpen(true)}
          getRowId={(p) => p.data.id}
        />
      </ModulePageCard.Table>

      {/* ── Request Refund Modal ── */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Request Fee Refund"
        size="md"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button variant="ghost" size="sm" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleRequestRefund} loading={submitting}>
              Submit Refund Request
            </Button>
          </div>
        }
      >
        <form onSubmit={handleRequestRefund} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-text mb-1">Select Student *</label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-card-bg text-text text-xs focus:ring-1 focus:ring-primary-500"
              required
            >
              <option value="">-- Choose Candidate --</option>
              {students.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.firstName} {st.lastName} ({st.studentCode || 'STU'})
                </option>
              ))}
            </select>
          </div>

          {studentInvoices.length > 0 && (
            <div>
              <label className="block font-semibold text-text mb-1">Link to Invoice (Optional)</label>
              <select
                value={selectedInvoiceId}
                onChange={(e) => setSelectedInvoiceId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-card-bg text-text text-xs focus:ring-1 focus:ring-primary-500"
              >
                <option value="">-- General / Non-Invoiced --</option>
                {studentInvoices.map((inv) => (
                  <option key={inv.id} value={inv.id}>
                    {inv.invoiceNo} (Paid: {formatMoney(inv.amountPaid, inv.currency)})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block font-semibold text-text mb-1">Refund Amount *</label>
            <Input
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-text mb-1">Refund Method *</label>
            <select
              value={refundMethod}
              onChange={(e) => setRefundMethod(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-card-bg text-text text-xs focus:ring-1 focus:ring-primary-500"
            >
              <option value="BANK_TRANSFER">Direct Bank Transfer</option>
              <option value="CHEQUE">Cheque / Demand Draft</option>
              <option value="CASH">Cash Settlement</option>
              <option value="ORIGINAL_PAYMENT">Reverse to Original Gateway</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-text mb-1">Reason for Refund *</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              placeholder="e.g. Visa rejection fee waiver or course withdrawal"
              className="w-full px-3 py-2 rounded-lg border border-border bg-card-bg text-text text-xs focus:ring-1 focus:ring-primary-500"
              required
            />
          </div>
        </form>
      </Modal>

      {/* ── Disburse Refund Modal ── */}
      <Modal
        open={Boolean(disburseTarget)}
        onClose={() => setDisburseTarget(null)}
        title="Disburse Refund"
        subtitle={disburseTarget ? `${disburseTarget.refundNo} · ${studentFullName(disburseTarget)}` : undefined}
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2 w-full">
            <Button variant="ghost" size="sm" onClick={() => setDisburseTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              loading={submitting}
              onClick={handleDisburseSubmit}
            >
              Confirm &amp; Post Debit
            </Button>
          </div>
        }
      >
        <form onSubmit={handleDisburseSubmit} className="space-y-3 text-xs">
          <label className="block font-semibold text-text">
            Bank Transaction / Cheque / UTR Reference *
          </label>
          <Input
            type="text"
            value={disburseTxRef}
            onChange={(e) => setDisburseTxRef(e.target.value)}
            placeholder="e.g. REF-TX-991820"
            required
          />
        </form>
      </Modal>
    </div>
  );
}
