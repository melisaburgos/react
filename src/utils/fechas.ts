import { differenceInCalendarDays, isValid } from "date-fns";

export function calcularDiferenciaDias(
    fechaInicio: Date,
    fechaFin: Date
): number {

    if (!isValid(fechaInicio) || !isValid(fechaFin)) {
        throw new Error("Las fechas introducidas no son válidas");
    }

    return differenceInCalendarDays(fechaFin, fechaInicio);
}