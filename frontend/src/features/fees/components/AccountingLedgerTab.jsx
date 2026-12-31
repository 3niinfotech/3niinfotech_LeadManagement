import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  FiDownload,
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiBook,
  FiCalendar,
  FiRefreshCw,
  FiX,
} from 'react-icons/fi';
import ModulePageCard from '../../../components/layout/ModulePageLayout';
import ModuleToolbar, {
  ModuleToolbarSearch,
  ModuleToolbarActions,
} from '../../../components/layout/ModuleToolbar';
import DataGrid from '../../../components/table/DataGrid';
import Button from '../../../components/ui/Button';
import Badge from '../../../components/ui/Badge';
import Pagination from '../../../components/ui/Pagination';
import SearchInput from '../../../components/ui/SearchInput';
import { apiGet } from '../../../api/apiClient';
import { STORAGE_KEYS } from '../../../config/storageKeys';
import toastService from '../../../services/toast/toast.service';
import { formatMoney, formatFeeDate, formatFeeTime } from '../config/feesConstants';

const centerCell = 'crm-grid-cell crm-grid-cell--center';
const centerHeader = 'crm-grid-header-cell crm-grid-header-cell--center';

export default function AccountingLedgerTab() {
  const [entries, setEntries] = useState([]);
  const [summary, setSummary] = useState({ totalCredits: 0, totalDebits: 0, netBalance: 0 });
  const [pagination, setPagination] = useState({ page: 1, limit: 25, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [entryType, setEntryType] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const loadLedger = useCallback(async (page = 1, limit = pagination.limit) => {
    try {
      setLoading(true);
      const [listRes, sumRes] = await Promise.all([
        apiGet('/ledger', {
          entryType: entryType || undefined,
          from: from || undefined,
          to: to || undefined,
          page,
          limit,
        }),
        apiGet('/ledger/summary', {
          from: from || undefined,
          to: to || undefined,
        }),
      ]);

      setEntries(listRes?.data || []);
      setPagination(
        listRes?.pagination || { page, limit, total: 0, totalPages: 1 },
      );
      setSummary(sumRes?.data || { totalCredits: 0, totalDebits: 0, netBalance: 0 });
    } catch {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  }, [entryType, from, to, pagination.limit]);

  useEffect(() => {
    loadLedger(1, pagination.limit);
  }, [entryType, from, to]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleExport = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (entryType) queryParams.append('entryType', entryType);
      if (from) queryParams.append('from', from);
      if (to) queryParams.append('to', to);

      const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
      const response = await fetch(`/api/ledger/export?${queryParams.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `General_Ledger_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toastService.success('Accounting ledger exported to CSV');
    } catch {
      toastService.error('Export failed');
    }
  };

  const setPresetToday = () => {
    const today = new Date().toISOString().slice(0, 10);
    setFrom(today);
    setTo(today);
  };

  const setPresetThisMonth = () => {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().slice(0, 10);
    setFrom(firstDay);
    setTo(lastDay);
  };

  const clearDateRange = () => {
    setFrom('');
    setTo('');
  };

  const filteredEntries = useMemo(() => {
    if (!searchQuery.trim()) return entries;
    const q = searchQuery.toLowerCase().trim();
    return entries.filter((e) => {
      const desc = (e.description || '').toLowerCase();
      const entryNo = (e.entryNo || '').toLowerCase();
      const type = (e.entryType || '').toLowerCase();
      const creator = `${e.createdBy?.firstName || ''} ${e.createdBy?.lastName || ''}`.toLowerCase();
      return desc.includes(q) || entryNo.includes(q) || type.includes(q) || creator.includes(q);
    });
  }, [entries, searchQuery]);

  const statItems = useMemo(() => [
    {
      key: 'total',
      label: 'All Transactions',
      value: pagination.total || entries.length,
      filterValue: null,
      icon: FiBook,
      tone: 'neutral',
      subtext: 'Audited Ledger',
      subtextTone: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
    },
    {
      key: 'inflow',
      label: 'Total Inflow',
      value: `+${formatMoney(summary.totalCredits)}`,
      filterValue: 'PAYMENT',
      icon: FiTrendingUp,
      tone: 'success',
      subtext: 'Fee Collections',
      subtextTone: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
    },
    {
      key: 'outflow',
      label: 'Total Outflow',
      value: `-${formatMoney(summary.totalDebits)}`,
      filterValue: 'EXPENSE',
      icon: FiTrendingDown,
      tone: 'danger',
      subtext: 'Expenses & Outflows',
      subtextTone: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300',
    },
    {
      key: 'balance',
      label: 'Current Balance',
      value: formatMoney(summary.netBalance),
      filterValue: null,
      icon: FiDollarSign,
      tone: summary.netBalance >= 0 ? 'primary' : 'danger',
      share: false,
      subtext: summary.netBalance >= 0 ? 'Net Liquidity' : 'Deficit',
      subtextTone: 'bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300',
    },
  ], [pagination.total, entries.length, summary]);

  const columns = useMemo(() => [
    {
      field: 'entryNo',
      headerName: 'Entry No',
      width: 150,
      cellRenderer: (p) => (
        <span className="font-mono text-[11px] font-semibold text-text tabular-nums">{p.value || '—'}</span>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'createdAt',
      headerName: 'Date & Time',
      width: 145,
      valueGetter: (p) => `${formatFeeDate(p.data?.createdAt)} · ${formatFeeTime(p.data?.createdAt)}`,
      cellClass: `${centerCell} text-text-muted tabular-nums text-[11px]`,
      headerClass: centerHeader,
    },
    {
      field: 'entryType',
      headerName: 'Type',
      width: 100,
      cellRenderer: (p) => (
        <div className="flex items-center justify-center w-full">
          <Badge color={p.data?.isCredit ? 'success' : 'danger'}>{p.value}</Badge>
        </div>
      ),
      cellClass: centerCell,
      headerClass: centerHeader,
    },
    {
      field: 'description',
      headerName: 'Particulars / Description',
      minWidth: 210,
      flex: 1,
      cellRenderer: (p) => (
        <span className="text-text font-medium truncate text-left w-full block" title={p.value || ''}>
          {p.value || '—'}
        </span>
      ),
      cellClass: 'crm-grid-cell',
      headerClass: centerHeader,
    },
    {
      colId: 'debit',
      headerName: 'Debit (-)',
      width: 105,
      valueGetter: (p) => (!p.data?.isCredit ? `-${formatMoney(p.data?.amount)}` : '—'),
      cellClass: `${centerCell} font-mono font-bold tabular-nums text-rose-600 dark:text-rose-400`,
      headerClass: centerHeader,
    },
    {
      colId: 'credit',
      headerName: 'Credit (+)',
      width: 105,
      valueGetter: (p) => (p.data?.isCredit ? `+${formatMoney(p.data?.amount)}` : '—'),
      cellClass: `${centerCell} font-mono font-bold tabular-nums text-emerald-600 dark:text-emerald-400`,
      headerClass: centerHeader,
    },
    {
      field: 'balanceAfter',
      headerName: 'Balance',
      width: 115,
      valueGetter: (p) => formatMoney(p.data?.balanceAfter),
      cellClass: `${centerCell} font-mono font-bold tabular-nums text-text`,
      headerClass: centerHeader,
    },
    {
      colId: 'loggedBy',
      headerName: 'Logged By',
      width: 125,
      valueGetter: (p) =>
        p.data?.createdBy
          ? `${p.data.createdBy.firstName} ${p.data.createdBy.lastName || ''}`.trim()
          : 'System',
      cellClass: `${centerCell} text-text-muted text-[11px]`,
      headerClass: centerHeader,
    },
  ], []);

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
      <ModulePageCard.Stats
        items={statItems}
        activeFilter={entryType}
        onSelect={setEntryType}
        loading={loading && entries.length === 0}
        ariaLabel="Ledger summary metrics"
        layout="grid"
      />

      <ModulePageCard.Toolbar>
        <ModuleToolbar>
          <ModuleToolbarSearch>
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search particulars or entry no..."
              size="sm"
            />
          </ModuleToolbarSearch>

          <ModuleToolbarActions>
            <div className="flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/60 p-1 rounded-lg border border-border">
              {[
                { id: null, label: 'All' },
                { id: 'PAYMENT', label: 'Payments' },
                { id: 'EXPENSE', label: 'Expenses' },
                { id: 'REFUND', label: 'Refunds' },
              ].map(({ id, label }) => {
                const active = entryType === id;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setEntryType(id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-all ${
                      active
                        ? 'bg-card-bg text-primary-600 dark:text-primary-300 shadow-xs font-bold'
                        : 'text-text-muted hover:text-text'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="hidden xl:flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900/40 px-2 py-1 rounded-lg border border-border text-xs text-text-muted">
              <FiCalendar className="w-3.5 h-3.5 shrink-0" />
              <input
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="px-1.5 py-0.5 rounded border border-border bg-card-bg text-text text-xs"
                title="From Date"
              />
              <span className="text-[11px]">to</span>
              <input
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="px-1.5 py-0.5 rounded border border-border bg-card-bg text-text text-xs"
                title="To Date"
              />
              {(from || to) && (
                <button
                  type="button"
                  onClick={clearDateRange}
                  className="p-0.5 text-text-muted hover:text-text cursor-pointer"
                  title="Clear date range"
                >
                  <FiX className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="hidden md:flex items-center gap-1">
              <Button size="sm" variant="outline" onClick={setPresetToday}>Today</Button>
              <Button size="sm" variant="outline" onClick={setPresetThisMonth}>This Month</Button>
            </div>

            <Button
              size="sm"
              variant="outline"
              icon={FiRefreshCw}
              onClick={() => loadLedger(pagination.page, pagination.limit)}
              loading={loading}
            >
              Refresh
            </Button>

            <Button size="sm" variant="outline-primary" icon={FiDownload} onClick={handleExport}>
              Export CSV
            </Button>
          </ModuleToolbarActions>
        </ModuleToolbar>
      </ModulePageCard.Toolbar>

      <ModulePageCard.Table className="flex-1 min-h-0">
        <DataGrid
          columns={columns}
          rowData={filteredEntries}
          loading={loading}
          pagination={false}
          height="100%"
          emptyTitle={searchQuery ? 'No matching ledger transactions' : 'No accounting ledger entries'}
          emptyDescription={
            searchQuery
              ? 'Try refining your search keyword or clearing date filters.'
              : 'All financial transactions, student payments, expenses, and refunds will be chronologically logged here.'
          }
          emptyActionLabel={searchQuery || from || to ? 'Clear Filters' : undefined}
          onEmptyAction={
            searchQuery || from || to
              ? () => {
                  setSearchQuery('');
                  clearDateRange();
                  setEntryType(null);
                }
              : undefined
          }
          getRowId={(p) => p.data.id}
        />
      </ModulePageCard.Table>

      <Pagination
        page={pagination.page || 1}
        limit={pagination.limit || 25}
        total={pagination.total || filteredEntries.length}
        totalPages={pagination.totalPages || 1}
        onPageChange={(p) => loadLedger(p, pagination.limit)}
        onPageSizeChange={(lim) => loadLedger(1, lim)}
      />
    </div>
  );
}
