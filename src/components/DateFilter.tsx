import DateRangePicker from "react-bootstrap-daterangepicker";
import moment from "moment";

interface DateFilterProps {
  value: string;
  onChange: (value: string) => void;
}

const initialSettings = {
  startDate: moment().startOf("day"),
  endDate: moment().endOf("day"),
  timePicker: false,
  ranges: {
    Hoje: [moment(), moment()],
    Ontem: [moment().subtract(1, "days"), moment().subtract(1, "days")],
    "Últimos 7 Dias": [moment().subtract(6, "days"), moment()],
    "Últimos 30 Dias": [moment().subtract(29, "days"), moment()],
    "Este Mês": [moment().startOf("month"), moment().endOf("month")],
    "Mês Passado": [
      moment().subtract(1, "month").startOf("month"),
      moment().subtract(1, "month").endOf("month"),
    ],
  },
  locale: {
    customRangeLabel: "Personalizado", // 👈 muda o texto “Custom Range”
    applyLabel: "Aplicar",
    cancelLabel: "Cancelar",
    fromLabel: "De",
    toLabel: "Até",
    daysOfWeek: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
    monthNames: [
      "Janeiro",
      "Fevereiro",
      "Março",
      "Abril",
      "Maio",
      "Junho",
      "Julho",
      "Agosto",
      "Setembro",
      "Outubro",
      "Novembro",
      "Dezembro",
    ],
    firstDay: 0, // domingo
  },
};
export default function DateFilter({ value, onChange }: DateFilterProps) {
  return (
    <div className="position-relative daterange-wraper me-2">
      <div className="input-groupicon calender-input">
        <DateRangePicker
          initialSettings={initialSettings}
          onCallback={(start, end) => {
            const formatted = `${start.format("DD/MM/YYYY")} - ${end.format(
              "DD/MM/YYYY"
            )}`;
            onChange(formatted);
          }}
        >
          <input
            name=""
            className="form-control date-range bookingrange"
            type="text"
            value={value}
            readOnly
          />
        </DateRangePicker >
      </div>

      <i className="fa-solid fa-calendar-days"  />
    </div>
  );
}
