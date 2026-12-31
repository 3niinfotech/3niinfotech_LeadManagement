import React, { useState, useEffect } from 'react';
import {
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiAlertCircle,
  FiCheckCircle,
  FiFileText,
  FiArrowUpRight,
  FiClock,
  FiRefreshCw,
  FiCreditCard,
  FiCalendar,
  FiTag,
  FiPlus,
  FiShield,
} from 'react-icons/fi';
import Avatar from '../../../components/ui/Avatar';
import Button from '../../../components/ui/Button';
import { apiGet } from '../../../api/apiClient';
import { formatMoney, formatPaymentMode } from '../config/feesConstants';

export default function FinancialDashboardTab({ onNavigateTab, onOpenInvoice }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = () => {
    setLoading(true);
    setError(null);
    apiGet('/invoices/accountant-dashboard')
      .then((res) => {
        setData(res?.data || null);
      })
      .catch((err) => {
        setError(err?.response?.data?.message || err?.message || 'Failed to load accountant dashboard');
        setData(null);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="w-full space-y-4 animate-pulse">
        {/* Top 4 Primary KPI Skeletons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-border" />
          ))}
        </div>
        {/* Secondary 4 Metrics Skeletons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-border" />
          ))}
        </div>
        {/* Split Tables Skeletons */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="h-80 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-border" />
          <div className="h-80 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-border" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center bg-card border border-border rounded-xl max-w-lg mx-auto my-8 shadow-xs">
        <div className="w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto mb-3">
          <FiAlertCircle className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-text text-base mb-1">Financial Data Unavailable</h3>
        <p className="text-text-muted text-xs mb-4">{error || 'Could not retrieve financial dashboard metrics.'}</p>
        <Button variant="primary" size="sm" icon={FiRefreshCw} onClick={fetchDashboard}>
          Retry Now
        </Button>
      </div>
    );
  }

  const { kpis, recentPayments = [], recentExpenses = [] } = data;
  const recoveryPct = kpis.totalBilled > 0 ? Math.round((kpis.totalCollected / kpis.totalBilled) * 100) : 100;

  return (
    <div className="w-full space-y-4 pb-6">
      {/* ══════════════════════════════════════════════════════════════════
          1. PRIMARY FINANCIAL KPIS (4 Main Balance Drivers)
         ══════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total Invoiced */}
        <div className="p-4 rounded-xl bg-card border border-border shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-muted">Total Invoiced</span>
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400">
              <FiFileText className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-xl font-bold text-text tabular-nums block">
              {formatMoney(kpis.totalBilled)}
            </span>
            <span className="text-[11px] text-text-muted mt-0.5 block truncate">
              Total candidate billing value
            </span>
          </div>
        </div>

        {/* Total Collections */}
        <div className="p-4 rounded-xl bg-card border border-border shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-muted">Total Collections</span>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
              <FiCheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums block">
              {formatMoney(kpis.totalCollected)}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-bold bg-emerald-100/70 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                {recoveryPct}% recovery
              </span>
              <span className="text-[11px] text-text-muted">settled</span>
            </div>
          </div>
        </div>

        {/* Outstanding Balance */}
        <div className="p-4 rounded-xl bg-card border border-border shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-muted">Outstanding Balance</span>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400">
              <FiAlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-xl font-bold text-amber-600 dark:text-amber-400 tabular-nums block">
              {formatMoney(kpis.totalOutstanding)}
            </span>
            <span className="text-[11px] font-medium text-amber-600/90 dark:text-amber-400/90 mt-0.5 block truncate">
              {kpis.overdueCount > 0 ? `${kpis.overdueCount} overdue (${formatMoney(kpis.overdueAmount)})` : 'All invoices on schedule'}
            </span>
          </div>
        </div>

        {/* Net Operational Cash */}
        <div className="p-4 rounded-xl bg-card border border-border shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-muted">Net Operational Cash</span>
            <div className={`p-2 rounded-lg ${
              kpis.netCashFlow >= 0
                ? 'bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400'
                : 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400'
            }`}>
              <FiDollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <span className={`text-xl font-bold tabular-nums block ${
              kpis.netCashFlow >= 0 ? 'text-primary-600 dark:text-primary-400' : 'text-rose-600 dark:text-rose-400'
            }`}>
              {formatMoney(kpis.netCashFlow)}
            </span>
            <span className="text-[11px] text-text-muted mt-0.5 block truncate">
              Collections − (expenses + refunds)
            </span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          2. SECONDARY CASH FLOW CARDS (Today, Month, Expenses, Refunds)
         ══════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Today's Collections */}
        <div className="p-3.5 rounded-xl bg-card border border-border shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block">
              Today's Collections
            </span>
            <span className="text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums block mt-0.5">
              {formatMoney(kpis.todayCollected)}
            </span>
            <span className="text-[10px] text-text-muted block mt-0.5">
              Live intraday receipts
            </span>
          </div>
          <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <FiCalendar className="w-4 h-4" />
          </div>
        </div>

        {/* This Month's Inflow */}
        <div className="p-3.5 rounded-xl bg-card border border-border shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block">
              This Month's Inflow
            </span>
            <span className="text-base font-bold text-text tabular-nums block mt-0.5">
              {formatMoney(kpis.monthCollected)}
            </span>
            <span className="text-[10px] text-text-muted block mt-0.5">
              Current monthly revenue
            </span>
          </div>
          <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <FiTrendingUp className="w-4 h-4" />
          </div>
        </div>

        {/* Operating Expenses */}
        <div className="p-3.5 rounded-xl bg-card border border-border shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block">
              Operating Expenses
            </span>
            <span className="text-base font-bold text-rose-600 dark:text-rose-400 tabular-nums block mt-0.5">
              {formatMoney(kpis.totalExpenses)}
            </span>
            <span className="text-[10px] text-text-muted block mt-0.5">
              Approved vendor payouts
            </span>
          </div>
          <div className="w-9 h-9 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <FiTrendingDown className="w-4 h-4" />
          </div>
        </div>

        {/* Disbursed Refunds */}
        <div className="p-3.5 rounded-xl bg-card border border-border shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block">
              Disbursed Refunds
            </span>
            <span className="text-base font-bold text-purple-600 dark:text-purple-400 tabular-nums block mt-0.5">
              {formatMoney(kpis.totalRefunds)}
            </span>
            <span className="text-[10px] text-text-muted block mt-0.5">
              Completed student refunds
            </span>
          </div>
          <div className="w-9 h-9 rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
            <FiCreditCard className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          3. PENDING ACTION ALERTS (Only shown when action needed)
         ══════════════════════════════════════════════════════════════════ */}
      {(kpis.pendingProofsCount > 0 || kpis.pendingRefundsCount > 0) && (
        <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/90 dark:border-amber-800/60 flex items-center justify-between text-xs flex-wrap gap-2.5 shadow-2xs">
          <div className="flex items-center gap-2 flex-wrap">
            <FiClock className="text-amber-600 dark:text-amber-400 w-4 h-4 shrink-0" />
            <span className="font-bold text-amber-950 dark:text-amber-200">Attention Required:</span>
            {kpis.pendingProofsCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/70 text-amber-900 dark:text-amber-200 font-semibold text-[11px]">
                {kpis.pendingProofsCount} payment proof{kpis.pendingProofsCount > 1 ? 's' : ''} pending review
              </span>
            )}
            {kpis.pendingRefundsCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-900/70 text-rose-900 dark:text-rose-200 font-semibold text-[11px]">
                {kpis.pendingRefundsCount} refund{kpis.pendingRefundsCount > 1 ? 's' : ''} awaiting approval
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {kpis.pendingProofsCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigateTab?.('proofs')}
                className="text-xs font-bold text-primary-700 dark:text-primary-300 hover:underline cursor-pointer"
              >
                Review Proofs →
              </button>
            )}
            {kpis.pendingRefundsCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigateTab?.('refunds')}
                className="text-xs font-bold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer"
              >
                Review Refunds →
              </button>
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          4. BALANCED TWO-COLUMN SECTION: COLLECTIONS & OPERATING EXPENSES
         ══════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        {/* ── LEFT PANE: Recent Fee Collections ── */}
        <div className="p-4 bg-card rounded-xl border border-border shadow-2xs space-y-3 flex flex-col">
          <div className="flex items-center justify-between pb-2 border-b border-border/80">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                <FiCheckCircle className="w-3.5 h-3.5" />
              </div>
              <h4 className="font-bold text-text text-xs">
                Recent Fee Collections
              </h4>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-100 dark:bg-slate-800 text-text-muted">
                {recentPayments.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab?.('invoices')}
              className="text-[11px] font-semibold text-primary-600 hover:underline cursor-pointer inline-flex items-center gap-0.5"
            >
              All Invoices <FiArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {recentPayments.length === 0 ? (
            <div className="py-12 text-center text-text-muted text-xs">
              <FiCreditCard className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
              <p className="font-medium text-text">No fee collections recorded yet</p>
              <p className="text-[11px] text-text-muted mt-0.5">Collected candidate payments will appear here in real time.</p>
            </div>
          ) : (
            <div className="max-h-[380px] overflow-y-auto space-y-1.5 pr-1">
              {recentPayments.map((p) => {
                const sName = [p.student?.firstName, p.student?.lastName].filter(Boolean).join(' ') || 'Student';
                const receiptNum = p.receipts?.[0]?.receiptNo || p.invoice?.invoiceNo || 'Payment';
                const modeLabel = formatPaymentMode(p.mode);

                return (
                  <div
                    key={p.id}
                    onClick={() => {
                      if (p.invoice?.id) onOpenInvoice?.(p.invoice);
                      else onNavigateTab?.('invoices');
                    }}
                    className="p-2.5 rounded-lg border border-border/60 hover:border-border bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/80 transition-all flex items-center justify-between gap-3 cursor-pointer group"
                    title="Click to view invoice details"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar name={sName} size="sm" />
                      <div className="min-w-0">
                        <span className="font-semibold text-text text-xs truncate block group-hover:text-primary-600 transition-colors">
                          {sName}
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="font-mono text-[10px] text-text-muted bg-slate-200/60 dark:bg-slate-700/60 px-1.5 py-0.2 rounded truncate">
                            {receiptNum}
                          </span>
                          {p.student?.studentCode && (
                            <span className="text-[10px] text-text-muted truncate hidden sm:inline">
                              · {p.student.studentCode}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs block tabular-nums">
                        +{formatMoney(p.amount)}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 inline-block mt-0.5">
                        {modeLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ── RIGHT PANE: Recent Operating Expenses & Budget Summary ── */}
        <div className="p-4 bg-card rounded-xl border border-border shadow-2xs space-y-3 flex flex-col">
          <div className="flex items-center justify-between pb-2 border-b border-border/80">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                <FiTrendingDown className="w-3.5 h-3.5" />
              </div>
              <h4 className="font-bold text-text text-xs">
                Recent Operating Expenses
              </h4>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-100 dark:bg-slate-800 text-text-muted">
                {recentExpenses.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab?.('expenses')}
              className="text-[11px] font-semibold text-primary-600 hover:underline cursor-pointer inline-flex items-center gap-0.5"
            >
              All Expenses <FiArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {recentExpenses.length === 0 ? (
            <div className="py-12 text-center text-text-muted text-xs">
              <FiTag className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
              <p className="font-medium text-text">No operating expenses recorded yet</p>
              <p className="text-[11px] text-text-muted mt-0.5">Recorded operating expenses will appear here.</p>
              <Button
                variant="outline"
                size="xs"
                icon={FiPlus}
                className="mt-3 mx-auto"
                onClick={() => onNavigateTab?.('expenses')}
              >
                Log First Expense
              </Button>
            </div>
          ) : (
            <div className="max-h-[380px] overflow-y-auto space-y-2 pr-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                {recentExpenses.map((exp) => (
                  <div
                    key={exp.id}
                    onClick={() => onNavigateTab?.('expenses')}
                    className="p-2.5 rounded-lg border border-border/60 hover:border-border bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800/80 transition-all flex items-center justify-between gap-3 cursor-pointer group"
                    title="Click to view expenses list"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                        <FiTag className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-semibold text-text text-xs truncate block group-hover:text-primary-600 transition-colors">
                          {exp.title}
                        </span>
                        <span className="text-[10px] text-text-muted block truncate">
                          {exp.category?.name || 'Operational Expense'}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-bold text-rose-600 dark:text-rose-400 text-xs block tabular-nums">
                        -{formatMoney(exp.amount)}
                      </span>
                      <span className="text-[10px] text-text-muted block mt-0.5">
                        {new Date(exp.expenseDate).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Operational Expense Balance Card (Prevents lopsided void) ── */}
              <div className="mt-3 p-3 rounded-lg border border-border/80 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <FiShield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-[11px] font-bold text-text">Operational Outflow Status</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                    Budget Healthy
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-border/60">
                  <div>
                    <span className="text-text-muted block text-[10px]">Total Expenses:</span>
                    <strong className="text-rose-600 dark:text-rose-400 tabular-nums">
                      {formatMoney(kpis.totalExpenses)}
                    </strong>
                  </div>
                  <div>
                    <span className="text-text-muted block text-[10px]">Operating Margin:</span>
                    <strong className="text-text tabular-nums">
                      {kpis.totalCollected > 0
                        ? `${Math.max(0, Math.round(((kpis.totalCollected - kpis.totalExpenses) / kpis.totalCollected) * 100))}%`
                        : '100%'}
                    </strong>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="xs"
                  icon={FiPlus}
                  className="w-full justify-center mt-1"
                  onClick={() => onNavigateTab?.('expenses')}
                >
                  Record New Expense
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
