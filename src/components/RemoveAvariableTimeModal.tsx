import { Link } from "react-router-dom";

interface removeAvariableTimeByDayProps{
  removeAvariableTimeByDay:()=>void
}

export function RemoveAvariableTimeModal(props:removeAvariableTimeByDayProps) {
  return (
    <div className="modal fade info-modal" id="delete_slot">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body">
            <div className="success-wrap">
              <div className="success-info">
                <div className="text-center">
                  <span className="icon-success bg-red">
                    <i className="fa-solid fa-xmark" />
                  </span>
                  <h3>Remover horários</h3>
                  <p>Tem certeza de que deseja remover esses espaços?</p>
                </div>
              </div>
            </div>
            <div className="modal-btn text-center">
              <Link to="#" className="btn btn-gray" data-bs-dismiss="modal" onClick={props.removeAvariableTimeByDay}>
                Sim, Remova
              </Link>
              <button
                className="btn btn-primary prime-btn"
                data-bs-dismiss="modal"
              >
                Não, eu mudei de ideia
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
