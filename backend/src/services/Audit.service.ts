import { AuditLogModel } from "../models/AuditLog.model.ts";

export class AuditService {
  async log(
    userId: string,
    action: string,
    metadata?: Record<string, any>
  ) {
    const auditData: {
      userId: string;
      action: string;
      metadata?: Record<string, any>;
    } = {
      userId,
      action
    };

    if (metadata) {
      auditData.metadata = metadata;
    }

    return AuditLogModel.create(auditData);
  }
}
