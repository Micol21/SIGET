import mongoose from "mongoose";
import { formatAR } from "../utils/dates.js";
const { Schema, model, models } = mongoose;
const { ObjectId } = Schema.Types;

// Ítems devueltos (sin _id propio)
const itemSchema = new Schema(
  {
    insumo:   { type: ObjectId, ref: "insumo", required: true }, // ref al modelo Insumo
    cantidad: { type: Number, default: 1, min: 1 },
  },
  { _id: false }
);

const devolucionSchema = new Schema(
  {
    fecha:   { type: Date, default: Date.now },
    usuario: { type: ObjectId, ref: "user", required: true },     // quién devuelve
    tecnico: { type: ObjectId, ref: "tecnico", required: true },  // quién recibe

    items: {
      type: [itemSchema],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: "La devolución debe contener al menos un ítem.",
      },
    },

    estado: {
      type: String,
      enum: ["RECIBIDA", "EN_REVISION", "A_STOCK", "RECHAZADA"],
      default: "RECIBIDA",
    },

    condicion: { type: String, trim: true }, // observaciones del estado de los insumos
    nota:      { type: String, trim: true },
  },
  { timestamps: true } 
);

// Índices útiles para listados y auditoría
devolucionSchema.index({ fecha: -1 });
devolucionSchema.index({ usuario: 1, fecha: -1 });


devolucionSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;

    ret.createdAtLocal = formatAR(ret.createdAt);
    ret.updatedAtLocal = formatAR(ret.updatedAt);
    return ret;
  },
});


const Devolucion = models.devolucion || model("devolucion", devolucionSchema);

export default Devolucion;
