export enum PermissionMethod {
  POST = 'POST',
  GET = 'GET',
  PUT = 'PUT',
  DELETE = 'DELETE',
}

export enum ProjectStatus {
  INITIATE = 'initiate',
  QUALIFICATION = 'qualification',
  LEAD = 'lead',
  QUOTATION = 'quotation',
  LOSE = 'lose',
  WIN = 'win',
}

export enum ProjectTaskType {
  CALL = 'call',
  EMAIL = 'email',
  MEETING = 'meeting',
  NOTE = 'note',
  TASK = 'task',
}

export enum ProductSource {
  SOURCE = 'source',
  LOCAL = 'local',
}

export enum QuotationStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  APPROVED = 'approved',
  ACCEPTED = 'accepted',
}

export enum QuotationType {
  LOCAL = 'local',
  EXPORT = 'export',
  ALLIN = 'all_in',
}
