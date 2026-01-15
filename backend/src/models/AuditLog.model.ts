import { Schema, model, Document } from "mongoose";

export interface IAuditLog extends Document {
  userId: string;
  action: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

const AuditLogSchema = new Schema<IAuditLog>(
  {
    userId: { type: String, required: true },
    action: { type: String, required: true },
    metadata: { type: Object }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const AuditLogModel = model<IAuditLog>(
  "AuditLog",
  AuditLogSchema
);
