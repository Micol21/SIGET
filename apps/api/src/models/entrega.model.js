import mongoose from "mongoose";
import { formatAR } from "../utils/dates.js";
const { Schema, model, models } = mongoose;
const { ObjectId } = Schema.Types;

// Subdocumento para cada ítem de la entrega 
const itemSchema = new Schema(
  {
    insumo:   { type: ObjectId, ref: "insumo", required: true }, // ref al modelo Insumo
    cantidad: { type: Number, default: 1, min: 1 },              
  },
  { _id: false }
);

const entregaSchema = new Schema(
  {
    fecha:   { type: Date, default: Date.now },
    usuario: { type: ObjectId, ref: "user", required: true },     // quién recibe
    tecnico: { type: ObjectId, ref: "tecnico", required: true },  // quién entrega

    // Al menos un ítem
    items: {
      type: [itemSchema],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: "La entrega debe contener al menos un ítem.",
      },
    },

    estado: {
      type: String,
      enum: ["NUEVA", "ENTREGADA", "ANULADA"],
      default: "NUEVA",
    },

    nota: { type: String, trim: true },
  },
  { timestamps: true } 
);

// Índices plus para consultas históricas por fecha/usuario.
entregaSchema.index({ fecha: -1 });
entregaSchema.index({ usuario: 1, fecha: -1 });


entregaSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;


    ret.createdAtLocal = formatAR(ret.createdAt);
    ret.updatedAtLocal = formatAR(ret.updatedAt);
    return ret;
  },
});


const Entrega = models.entrega || model("entrega", entregaSchema);

export default Entrega;
