import {
  balanceDue,
  daysOverdue,
  invoiceStatus,
  invoiceTotals,
  summarize,
  type Invoice,
  type InvoiceStatus,
  type InvoiceSummary,
  type ISODate,
  type Paise,
  type TaxBreakdown,
} from '@hisaab/core';
import { Inject, Injectable } from '@nestjs/common';
import { INVOICE_SOURCE, type InvoiceSource } from './invoice-source';

/** What the API returns for one invoice: the stored data plus everything worked out from it. */
export interface InvoiceView {
  id: string;
  number: string;
  customerName: string;
  issueDate: ISODate;
  dueDate: ISODate;
  status: InvoiceStatus;
  totals: TaxBreakdown;
  balanceDue: Paise;
  daysOverdue: number;
}

@Injectable()
export class InvoicesService {
  constructor(@Inject(INVOICE_SOURCE) private readonly source: InvoiceSource) {}

  async list(today: ISODate, status?: InvoiceStatus): Promise<InvoiceView[]> {
    const views = (await this.source.listInvoices()).map((invoice) => toView(invoice, today));
    return status ? views.filter((v) => v.status === status) : views;
  }

  async summary(today: ISODate): Promise<InvoiceSummary> {
    return summarize(await this.source.listInvoices(), today);
  }
}

function toView(invoice: Invoice, today: ISODate): InvoiceView {
  return {
    id: invoice.id,
    number: invoice.number,
    customerName: invoice.customerName,
    issueDate: invoice.issueDate,
    dueDate: invoice.dueDate,
    status: invoiceStatus(invoice, today),
    totals: invoiceTotals(invoice.lines, invoice.supplyType),
    balanceDue: invoice.state === 'issued' ? balanceDue(invoice) : 0,
    daysOverdue: daysOverdue(invoice, today),
  };
}
