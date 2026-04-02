import mongoose from "mongoose";
import { formatAR } from "../utils/dates.js";
const { Schema, model, models } = mongoose;
const { ObjectId } = Schema.Types;

const comprobanteSchema = new Schema(
  {
    tipo:  { type: String, enum: ["ENTREGA", "DEVOLUCION"], required: true },
    fecha: { type: Date, default: Date.now },

    // vínculo exclusivo: o a una Entrega o a una Devolución (no ambas)
    entrega:    { type: ObjectId, ref: "entrega" },
    devolucion: { type: ObjectId, ref: "devolucion" },

    ruta: { type: String, trim: true },   // si se guarda PDF (path/S3)
    hash: { type: String, trim: true },   // opcional: checksum/huella
  },
  { timestamps: true } 
);

// Regla XOR y coherencia con "tipo"
comprobanteSchema.pre("validate", function (next) {
  const count = (this.entrega ? 1 : 0) + (this.devolucion ? 1 : 0);
  if (count !== 1) {
    return next(
      new Error("Comprobante debe vincularse a UNA Entrega o UNA Devolución (exclusivo).")
    );
  }
  if (this.tipo === "ENTREGA" && !this.entrega)
    return next(new Error("Tipo ENTREGA requiere el campo 'entrega'."));
  if (this.tipo === "DEVOLUCION" && !this.devolucion)
    return next(new Error("Tipo DEVOLUCION requiere el campo 'devolucion'."));
  next();
});


comprobanteSchema.index({ tipo: 1, fecha: -1 });
comprobanteSchema.index({ entrega: 1 });
comprobanteSchema.index({ devolucion: 1 });


comprobanteSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;

    ret.createdAtLocal = formatAR(ret.createdAt);
    ret.updatedAtLocal = formatAR(ret.updatedAt);
    return ret;
  },
});


const Comprobante = models.comprobante || model("comprobante", comprobanteSchema);

export default Comprobante;
