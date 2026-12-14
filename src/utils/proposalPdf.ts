import { formatNumber } from './utils/calculations';
import { YearlyAmortizationRow } from '../types/mortgage';

export interface ProposalPDFData {
  currency: string;
  loanAmount: number;
  interestRate: number;
  rateType: 'fixed' | 'floating';
  fixedYears: string;
  selectedBankLabel?: string;
  variableFollowOn?: string;
  period: number;
  periodUnit: 'year' | 'month';
  monthlyEmi: number;
  totalInterest: number;
  processingFee: number;
  totalPayment: number;
  loanPercent: number;
  interestPercent: number;
  stressBuffer: number;
  stressEmi: number;
  dldFee: number;
  agencyCommission: number;
  mortgageReg: number;
  bankFee: number;
  valuation: number;
  totalFees: number;
  yearlySchedule: YearlyAmortizationRow[];
}

export function exportMortgageProposalPDF(data: ProposalPDFData): void {
  const {
    currency,
    loanAmount,
    interestRate,
    rateType,
    fixedYears,
    selectedBankLabel,
    variableFollowOn,
    period,
    periodUnit,
    monthlyEmi,
    totalInterest,
    processingFee,
    totalPayment,
    loanPercent,
    interestPercent,
    stressBuffer,
    stressEmi,
    dldFee,
    agencyCommission,
    mortgageReg,
    bankFee,
    valuation,
    totalFees,
    yearlySchedule,
  } = data;

  const rateLabel =
    rateType === 'fixed'
      ? `Fixed (${fixedYears === 'full' ? 'Full Tenure' : `${fixedYears} Year${fixedYears === '1' ? '' : 's'}`})`
      : 'Floating / Variable';

  const dateStr = new Date().toLocaleDateString('en-AE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const scheduleRows = yearlySchedule
    .slice(0, 15)
    .map(
      (row) => `
      <tr>
        <td>Year ${row.year}</td>
        <td>${currency} ${formatNumber(Math.round(row.totalPayment))}</td>
        <td class="blue">${currency} ${formatNumber(Math.round(row.totalPrincipal))}</td>
        <td class="green">${currency} ${formatNumber(Math.round(row.totalInterest))}</td>
        <td class="right bold">${currency} ${formatNumber(Math.round(row.endingBalance))}</td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>LoanZone Mortgage Proposal - ${currency} ${formatNumber(Math.round(loanAmount))}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      line-height: 1.45;
      font-size: 12px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #2563eb;
      padding-bottom: 14px;
      margin-bottom: 18px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .brand-badge {
      background: #2563eb;
      color: #ffffff;
      font-weight: 800;
      font-size: 14px;
      padding: 6px 12px;
      border-radius: 8px;
      letter-spacing: 0.3px;
    }
    .brand-title {
      font-size: 20px;
      font-weight: 800;
      color: #0f172a;
    }
    .brand-sub {
      font-size: 11px;
      color: #64748b;
    }
    .meta {
      text-align: right;
      font-size: 11px;
      color: #475569;
    }
    .meta strong { color: #0f172a; }
    .hero-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-bottom: 18px;
    }
    .card {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 12px;
      background: #f8fafc;
    }
    .card.primary {
      background: #eff6ff;
      border-color: #bfdbfe;
    }
    .card.stress {
      background: #ecfdf5;
      border-color: #a7f3d0;
    }
    .card-label {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #64748b;
      margin-bottom: 4px;
    }
    .card.primary .card-label { color: #1d4ed8; }
    .card.stress .card-label { color: #047857; }
    .card-value {
      font-size: 17px;
      font-weight: 800;
      color: #0f172a;
    }
    .card.primary .card-value { color: #1d4ed8; }
    .card.stress .card-value { color: #047857; }
    .card-sub {
      font-size: 10px;
      color: #64748b;
      margin-top: 2px;
    }
    .section {
      margin-bottom: 18px;
    }
    .section-title {
      font-size: 13px;
      font-weight: 800;
      color: #0f172a;
      border-left: 3px solid #2563eb;
      padding-left: 8px;
      margin-bottom: 10px;
    }
    .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    .kv-table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      overflow: hidden;
    }
    .kv-table td {
      padding: 7px 10px;
      border-bottom: 1px solid #f1f5f9;
      font-size: 11px;
    }
    .kv-table tr:last-child td { border-bottom: none; }
    .kv-table td.k { color: #64748b; font-weight: 600; }
    .kv-table td.v { text-align: right; font-weight: 700; color: #0f172a; }
    .sched-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
    }
    .sched-table th {
      background: #f1f5f9;
      color: #334155;
      font-weight: 700;
      text-align: left;
      padding: 7px 10px;
      border-bottom: 1px solid #cbd5e1;
    }
    .sched-table td {
      padding: 6px 10px;
      border-bottom: 1px solid #f1f5f9;
    }
    .sched-table th.right, .sched-table td.right { text-align: right; }
    .blue { color: #2563eb; font-weight: 600; }
    .green { color: #059669; font-weight: 600; }
    .bold { font-weight: 700; }
    .footer {
      margin-top: 18px;
      padding-top: 10px;
      border-top: 1px solid #e2e8f0;
      font-size: 10px;
      color: #64748b;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">
        <span class="brand-badge">⚡ LoanZone</span>
        <span class="brand-title">UAE Mortgage Proposal</span>
      </div>
      <div class="brand-sub" style="margin-top:4px;">
        Central Bank of UAE &amp; Dubai Land Department (DLD) Compliant Estimate
      </div>
    </div>
    <div class="meta">
      <div><strong>Prepared On:</strong> ${dateStr}</div>
      <div><strong>Currency:</strong> ${currency}</div>
    </div>
  </div>

  <div class="hero-grid">
    <div class="card primary">
      <div class="card-label">Monthly EMI</div>
      <div class="card-value">${currency} ${formatNumber(monthlyEmi)}</div>
      <div class="card-sub">${period} ${periodUnit}${period === 1 ? '' : 's'} @ ${interestRate}%</div>
    </div>
    <div class="card">
      <div class="card-label">Total Interest</div>
      <div class="card-value">${currency} ${formatNumber(totalInterest)}</div>
      <div class="card-sub">${interestPercent}% of total payment</div>
    </div>
    <div class="card">
      <div class="card-label">Total Payment</div>
      <div class="card-value">${currency} ${formatNumber(totalPayment)}</div>
      <div class="card-sub">${loanPercent}% Principal</div>
    </div>
    <div class="card stress">
      <div class="card-label">+${stressBuffer}% Stress EMI</div>
      <div class="card-value">${currency} ${formatNumber(stressEmi)}</div>
      <div class="card-sub">Buffer Rate: ${(interestRate + stressBuffer).toFixed(2)}%</div>
    </div>
  </div>

  <div class="two-col section">
    <div>
      <div class="section-title">Loan &amp; Rate Parameters</div>
      <table class="kv-table">
        <tr><td class="k">Loan Amount</td><td class="v">${currency} ${formatNumber(Math.round(loanAmount))}</td></tr>
        <tr><td class="k">Interest Rate</td><td class="v">${interestRate}% p.a.</td></tr>
        <tr><td class="k">Rate Structure</td><td class="v">${rateLabel}</td></tr>
        ${selectedBankLabel ? `<tr><td class="k">Selected Bank</td><td class="v">${selectedBankLabel}</td></tr>` : ''}
        ${variableFollowOn ? `<tr><td class="k">Follow-on Spread</td><td class="v">${variableFollowOn}</td></tr>` : ''}
        <tr><td class="k">Loan Tenure</td><td class="v">${period} ${periodUnit}${period === 1 ? '' : 's'}</td></tr>
        <tr><td class="k">Processing Fee</td><td class="v">${currency} ${formatNumber(processingFee)}</td></tr>
      </table>
    </div>
    <div>
      <div class="section-title">Estimated UAE Upfront Fees</div>
      <table class="kv-table">
        <tr><td class="k">DLD Transfer Fee (4% + 580)</td><td class="v">${currency} ${formatNumber(Math.round(dldFee))}</td></tr>
        <tr><td class="k">Agency Commission (2% + VAT)</td><td class="v">${currency} ${formatNumber(Math.round(agencyCommission))}</td></tr>
        <tr><td class="k">Mortgage Registration (0.25%)</td><td class="v">${currency} ${formatNumber(Math.round(mortgageReg))}</td></tr>
        <tr><td class="k">Bank Arrangement Fee (~1%)</td><td class="v">${currency} ${formatNumber(Math.round(bankFee))}</td></tr>
        <tr><td class="k">Property Valuation Fee</td><td class="v">${currency} ${formatNumber(valuation)}</td></tr>
        <tr><td class="k" style="color:#1d4ed8;">Total Upfront Fees</td><td class="v" style="color:#1d4ed8;">${currency} ${formatNumber(Math.round(totalFees))}</td></tr>
      </table>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Amortization Summary (First ${Math.min(15, yearlySchedule.length)} Years)</div>
    <table class="sched-table">
      <thead>
        <tr>
          <th>Year</th>
          <th>Annual Payment</th>
          <th>Principal Paid</th>
          <th>Interest Paid</th>
          <th class="right">Ending Balance</th>
        </tr>
      </thead>
      <tbody>
        ${scheduleRows}
      </tbody>
    </table>
  </div>

  <div class="footer">
    <span>⚡ Generated by LoanZone UAE Mortgage EMI Calculator</span>
    <span>Indicative proposal only. Final terms subject to bank appraisal &amp; CBUAE regulations.</span>
  </div>
</body>
</html>`;

  const printWindow = window.open('', '_blank', 'width=900,height=700');
  if (!printWindow) {
    window.print();
    return;
  }
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
  }, 300);
}
