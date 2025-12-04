/* eslint-disable @typescript-eslint/no-unused-expressions */
import { useState } from "react";
import { Link } from "react-router-dom";

interface TabContentDayProps {
  day: string;
  avariableTimes: string[];
  id:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";

  addAvariableTime: (
    inputText: string,
    day:
      | "monday"
      | "tuesday"
      | "wednesday"
      | "thursday"
      | "friday"
      | "saturday"
      | "sunday"
  ) => void;
}

export default function TabContentDay(props: TabContentDayProps) {
  const [activeDiv, setActiveDiv] = useState<boolean>(false);
  const [inputText, setInputText] = useState<string>("");

  return (
    <div
      className={`tab-pane ${props.id === "monday" ? "active show" : ""}`}
      id={props.id}
    >
      <div className="slot-box ">
        <div className="slot-header">
          <h5>{props.day}</h5>
          <ul>
            {activeDiv === true ? (
              <div className="flex gap-2 items-start h-[26px]">
                <input
                  className=" border border-[#E6E8EE] rounded-2xl w-28 text-center"
                  type="text"
                  onChange={(event) => setInputText(event.target.value)}
                />
                <button
                  className="btn btn-primary prime-btn h-full py-0"
                  onClick={() => {
                    props.addAvariableTime(inputText, props.id),
                      setActiveDiv(false);
                  }}
                >
                  Salvar
                </button>
                <button
                  className="btn btn-gray h-full py-0"
                  onClick={() => setActiveDiv(false)}
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <>
                <li>
                  <Link
                    to="#"
                    className="add-slot"
                    onClick={() => setActiveDiv(true)}
                  >
                    Adicionar horários
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className="del-slot"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_slot"
                  >
                    Excluir tudo
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
        <div className="slot-body">
          <ul className="time-slots">
            {props.avariableTimes.map((avariableTime, index) => (
              <li key={index}>
                <i className="isax isax-clock" />
                {avariableTime}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
