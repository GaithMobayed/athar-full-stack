import mongoose, { Document, Model, Schema } from "mongoose";


export interface IQrCode extends Document {
  slug: string;
  label: string;
  destinationUrl: string;
  createdAt: Date;
  updatedAt: Date;
}


const QrCodeSchema = new Schema<IQrCode>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^[a-z0-9]{8}$/,
    },
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    destinationUrl: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2048,
    },
  },
  { timestamps: true },
);

QrCodeSchema.index({ slug: 1 }, { unique: true });
QrCodeSchema.index({ createdAt: -1 });


const QrCode: Model<IQrCode> =
  (mongoose.models.QrCode as Model<IQrCode>) ||
  mongoose.model<IQrCode>("QrCode", QrCodeSchema);

export default QrCode;
