import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  FiPlus,
  FiCheck,
  FiDollarSign,
  FiTag,
  FiTrendingDown,
  FiClock,
  FiRefreshCw,
} from 'react-icons/fi';
import ModulePageCard from '../../../components/layout/ModulePageLayout';
import ModuleToolbar, {
  ModuleToolbarSearch,
  ModuleToolbarActions,
} from '../../../components/layout/ModuleToolbar';
import DataGrid from '../../../components/table/DataGrid';
import { createActionsColumn } from '../../../components/table/grid.columns';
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

function expenseStatusTone(status) {
  if (status === 'PAID') return 'success';
  if (status === 'APPROVED') return 'info';
  return 'warning';
}

export default function ExpensesTab() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // New Expense form
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [amount, setAmount] = useState('');
  const [vendorName, setVendorName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('BANK_TRANSFER');
  const [referenceNo, setReferenceNo] = useState('');
  const [notes, setNotes] = useState('');

  // New Category form
  const [catName, setCatName] = useState('');
  const [catCode, setCatCode] = useState('');

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [expRes, catRes] = await Promise.all([
        apiGet('/expenses', {
          categoryId: categoryFilter !== 'ALL' ? categoryFilter : undefined,
        }),
        apiGet('/expenses/categories'),
      ]);
      setExpenses(expRes?.data || []);
      const cats = catRes?.data || [];
      setCategories(cats);
      if (cats.length > 0 && !categoryId) setCategoryId(cats[0].id);
    } catch {
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, categoryId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateExpense = async (e) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!title.trim() || Number.isNaN(numAmount) || numAmount <= 0) {
      toastService.warning('Please enter valid expense details');
      return;
    }

    try {
      setSubmitting(true);
      await apiPost('/expenses', {
        title: title.trim(),
        categoryId,
        amount: numAmount,
        vendorName: vendorName.trim() || undefined,
        paymentMethod,
        referenceNo: referenceNo.trim() || undefined,
        notes: notes.trim() || undefined,
      });
      toastService.success('Expense recorded successfully');
      setExpenseModalOpen(false);
      setTitle('');
      setAmount('');
      setVendorName('');
      setReferenceNo('');
      setNotes('');
      loadData();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Failed to record expense');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim() || !catCode.trim()) {
      toastService.warning('Category name and code are required');
      return;
    }

    try {
      setSubmitting(true);
      await apiPost('/expenses/categories', {
        name: catName.trim(),
        code: catCode.trim(),
      });
      toastService.success('Expense category created');
      setCategoryModalOpen(false);
      setCatName('');
      setCatCode('');
      loadData();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Failed to create category');
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = useCallback(async (exp) => {
    const ok = await alertService.confirm({
      title: 'Approve Expense',
      text: `Approve expense "${exp.title}" for ${formatMoney(exp.amount)}?`,
      confirmButtonText: 'Yes, Approve',
    });
    if (!ok) return;

    try {
      await apiPost(`/expenses/${exp.id}/approve`, {});
      toastService.success('Expense approved');
      loadData();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Approval failed');
    }
  }, [loadData]);

  const handlePay = useCallback(async (exp) => {
    const ok = await alertService.confirm({
      title: 'Disburse & Pay Expense',
      text: `Mark expense "${exp.title}" as PAID? This will post a debit entry of ${formatMoney(exp.amount)} into the accounting ledger.`,
      confirmButtonText: 'Yes, Pay & Post Debit',
    });
    if (!ok) return;

    try {
      await apiPost(`/expenses/${exp.id}/pay`, {});
      toastService.success('Expense paid and posted to general ledger');
      loadData();
    } catch (err) {
      toastService.error(err?.response?.data?.message || err?.message || 'Payment failed');
    }
  }, [loadData]);

  const totalCount = expenses.length;
  const pendingCount = useMemo(() => expenses.filter((e) => e.status === 'PENDING').length, [expenses]);
  const approvedCount = useMemo(() => expenses.filter((e) => e.status === 'APPROVED').length, [expenses]);
  const paidCount = useMemo(() => expenses.filter((e) => e.status === 'PAID').length, [expenses]);
  const totalPaidAmount = useMemo(
    () => expenses.filter((e) => e.status === 'PAID').reduce((sum, e) => sum + Number(e.amount || 0), 0),
    [expenses],
  );

  const statItems = useMemo(() => [
    { key: 'total', label: 'Total Expenses', value: totalCount, filterValue: null, icon: FiTrendingDown, tone: 'neutral' },
    { key: 'pending', label: 'Pending Approval', value: pendingCount, filterValue: 'PENDING', icon: FiClock, tone: 'warning' },
    { key: 'approved', label: 'Approved', value: approvedCount, filterValue: 'APPROVED', icon: FiCheck, tone: 'info' },
    { key: 'paid', label: 'Paid Out', value: paidCount, filterValue: 'PAID', icon: FiDollarSign, tone: 'success' },
    {
      key: 'paid_metric',
      label: 'Total Paid Out',
      value: formatMoney(totalPaidAmount),
      filterValue: 'PAID',
      icon: FiDollarSign,
      tone: 'danger',
      share: false,
      subtext: 'Operational debits',
      subtextTone: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300',
    },
  ], [totalCount, pendingCount, approvedCount, paidCount, totalPaidAmount]);

  const filteredExpenses = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return expenses.filter((exp) => {
      if (statusFilter && exp.status !== statusFilter) return false;
      if (!q) return true;
      const expNo = (exp.expenseNo || '').toLowerCase();
      const t = (exp.title || '').toLowerCase();
      const v = (exp.vendorName || '').toLowerCase();
      const c = (exp.category?.name || '').toLowerCase();
      const ref = (exp.referenceNo || '').toLowerCase();
      return expNo.includes(q) || t.includes(q) || v.includes(q) || c.includes(q) || ref.includes(q);
    });
  }, [expenses, statusFilter, searchQuery]);

  const columns = useMemo(() => [
    {
      field: 'expenseNo',
      headerName: 'Expense No',
      width: 145,
      cellRenderer: (p) => (
        <span className="font-mono text-[11px] font-semibold text-text tabular-nums">{p.value || '—'}</span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'title',
      headerName: 'Expense Title',
      minWidth: 180,
      flex: 1.2,
      cellRenderer: (p) => (
        <span className="font-semibold text-text truncate" title={p.value || ''}>{p.value || '—'}</span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      colId: 'category',
      headerName: 'Category',
      width: 130,
      valueGetter: (p) => p.data?.category?.name || 'General',
      cellRenderer: (p) => (
        <div className="flex items-center justify-center w-full">
          <Badge color="secondary">{p.value}</Badge>
        </div>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'vendorName',
      headerName: 'Vendor',
      minWidth: 115,
      flex: 0.7,
      valueFormatter: (p) => p.value || '—',
      cellClass: `${centerCell} text-text`,
      headerClass: centerHeader,
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 95,
      valueGetter: (p) => `-${formatMoney(p.data?.amount)}`,
      cellClass: `${centerCell} font-bold tabular-nums text-rose-600 dark:text-rose-400`,
      headerClass: centerHeader,
    },
    {
      field: 'expenseDate',
      headerName: 'Date',
      width: 108,
      valueFormatter: (p) => formatFeeDate(p.value),
      cellClass: `${centerCell} text-text-muted tabular-nums text-[11px]`,
      headerClass: centerHeader,
    },
    {
      field: 'paymentMethod',
      headerName: 'Mode',
      width: 105,
      valueGetter: (p) => formatPaymentMode(p.data?.paymentMethod),
      cellClass: `${centerCell} text-xs font-medium text-text`,
      headerClass: centerHeader,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 96,
      cellRenderer: (p) => (
        <div className="flex items-center justify-center w-full">
          <Badge color={expenseStatusTone(p.value)}>{p.value}</Badge>
        </div>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    createActionsColumn({
      width: 120,
      pinned: null,
      headerClass: centerHeader,
      cellClass: `${centerCell} crm-grid-actions-cell`,
      cellRenderer: ({ data }) => {
        if (!data) return null;
        if (data.status === 'PENDING') {
          return (
            <Button size="xs" variant="outline" icon={FiCheck} onClick={() => handleApprove(data)}>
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
              onClick={() => handlePay(data)}
            >
              Pay Expense
            </Button>
          );
        }
        return (
          <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
            Disbursed
          </span>
        );
      },
    }),
  ], [handleApprove, handlePay]);

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
      <ModulePageCard.Stats
        items={statItems}
        activeFilter={statusFilter}
        onSelect={setStatusFilter}
        loading={loading && expenses.length === 0}
        ariaLabel="Expense status filters"
        layout="grid"
      />

      <ModulePageCard.Toolbar>
        <ModuleToolbar>
          <ModuleToolbarSearch>
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, vendor, or ref..."
              size="sm"
            />
          </ModuleToolbarSearch>

          <ModuleToolbarActions>
            <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900/40 px-2 py-1 rounded-lg border border-border text-xs">
              <FiTag className="w-3.5 h-3.5 text-text-muted" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-transparent text-text text-xs border-none focus:outline-hidden font-medium cursor-pointer"
              >
                <option value="ALL">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/60 p-1 rounded-lg border border-border">
              {[
                { id: null, label: 'All', count: totalCount },
                { id: 'PENDING', label: 'Pending', count: pendingCount },
                { id: 'APPROVED', label: 'Approved', count: approvedCount },
                { id: 'PAID', label: 'Paid', count: paidCount },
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

            <Button size="sm" variant="outline" icon={FiRefreshCw} onClick={loadData} loading={loading}>
              Refresh
            </Button>

            <Button size="sm" variant="outline" icon={FiTag} onClick={() => setCategoryModalOpen(true)}>
              + Category
            </Button>

            <Button size="sm" variant="primary" icon={FiPlus} onClick={() => setExpenseModalOpen(true)}>
              Record Expense
            </Button>
          </ModuleToolbarActions>
        </ModuleToolbar>
      </ModulePageCard.Toolbar>

      <ModulePageCard.Table className="flex-1 min-h-0">
        <DataGrid
          columns={columns}
          rowData={filteredExpenses}
          loading={loading}
          pagination
          paginationPageSize={25}
          paginationPageSizeOptions={[10, 25, 50, 100]}
          height="100%"
          emptyTitle={
            searchQuery
              ? 'No matching expenses found'
              : statusFilter
              ? `No ${statusFilter.toLowerCase()} expenses`
              : 'No expenses logged'
          }
          emptyDescription={
            searchQuery
              ? 'Try refining your search keyword or clearing filters.'
              : 'Branch and operational expenses will appear here once recorded.'
          }
          emptyActionLabel="+ Record Expense"
          onEmptyAction={() => setExpenseModalOpen(true)}
          getRowId={(p) => p.data.id}
        />
      </ModulePageCard.Table>

      {/* ── Record Expense Modal ── */}
      <Modal
        open={expenseModalOpen}
        onClose={() => setExpenseModalOpen(false)}
        title="Record Operating Expense"
        size="md"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button variant="ghost" size="sm" onClick={() => setExpenseModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleCreateExpense} loading={submitting}>
              Save Expense
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreateExpense} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-text mb-1">Expense Title *</label>
            <Input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Office Broadband bill / Advertising campaign"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-text mb-1">Category *</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-card-bg text-text text-xs focus:ring-1 focus:ring-primary-500"
                required
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Amount *</label>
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
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-text mb-1">Vendor / Payee Name</label>
              <Input
                type="text"
                value={vendorName}
                onChange={(e) => setVendorName(e.target.value)}
                placeholder="e.g. Acme Tech Ltd"
              />
            </div>

            <div>
              <label className="block font-semibold text-text mb-1">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-card-bg text-text text-xs focus:ring-1 focus:ring-primary-500"
              >
                <option value="BANK_TRANSFER">Bank Transfer</option>
                <option value="UPI">UPI / QR</option>
                <option value="CASH">Cash</option>
                <option value="CHEQUE">Cheque</option>
                <option value="CARD">Credit / Debit Card</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-text mb-1">Reference / Invoice No</label>
            <Input
              type="text"
              value={referenceNo}
              onChange={(e) => setReferenceNo(e.target.value)}
              placeholder="e.g. INV-99120"
            />
          </div>

          <div>
            <label className="block font-semibold text-text mb-1">Internal Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 rounded-lg border border-border bg-card-bg text-text text-xs focus:ring-1 focus:ring-primary-500"
            />
          </div>
        </form>
      </Modal>

      {/* ── Add Category Modal ── */}
      <Modal
        open={categoryModalOpen}
        onClose={() => setCategoryModalOpen(false)}
        title="Add Expense Category"
        size="sm"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button variant="ghost" size="sm" onClick={() => setCategoryModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleCreateCategory} loading={submitting}>
              Create Category
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreateCategory} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-text mb-1">Category Name *</label>
            <Input
              type="text"
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="e.g. Marketing, Office Rent, Utilities"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-text mb-1">Category Code *</label>
            <Input
              type="text"
              value={catCode}
              onChange={(e) => setCatCode(e.target.value.toUpperCase())}
              placeholder="e.g. MKTG, RENT, UTIL"
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
