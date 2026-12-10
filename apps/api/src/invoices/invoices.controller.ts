import { isValidISODate, todayIn, type InvoiceStatus, type ISODate } from '@hisaab/core';
import { BadRequestException, Controller, Get, Inject, Query } from '@nestjs/common';
import { InvoicesService } from './invoices.service';

const STATUSES: readonly InvoiceStatus[] = ['draft', 'cancelled', 'paid', 'partially_paid', 'due', 'overdue'];

@Controller('invoices')
export class InvoicesController {
  constructor(@Inject(InvoicesService) private readonly invoices: InvoicesService) {}

  /** GET /invoices?status=overdue&today=2026-12-10 — `today` defaults to the current date in India. */
  @Get()
  list(@Query('status') status?: string, @Query('today') today?: string) {
    return this.invoices.list(parseToday(today), parseStatus(status));
  }

  /** GET /invoices/summary — outstanding, overdue and collected totals plus a count per status. */
  @Get('summary')
  summary(@Query('today') today?: string) {
    return this.invoices.summary(parseToday(today));
  }
}

function parseStatus(value: string | undefined): InvoiceStatus | undefined {
  if (value === undefined || value === '') return undefined;
  if (!(STATUSES as readonly string[]).includes(value)) {
    throw new BadRequestException(`status must be one of: ${STATUSES.join(', ')}`);
  }
  return value as InvoiceStatus;
}

function parseToday(value: string | undefined): ISODate {
  if (value === undefined || value === '') return todayIn();
  if (!isValidISODate(value)) throw new BadRequestException('today must be a date written as YYYY-MM-DD');
  return value;
}
