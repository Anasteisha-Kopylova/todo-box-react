import { Component } from "react";
import classNames from "classnames";

class Item extends Component {
  render() {
    const { task, onRemove } = this.props;

    return (
      <div>
        <div className="row">
          <div className="col-auto">
            <button 
              type="button" 
              className={classNames("btn", "btn-danger", "btn-sm")}
              onClick={() => onRemove(task.id)}
            >
              -
            </button>
          </div>
          <div className="col">{task.value}</div>
        </div>
        <hr />
      </div>
    );
  }
}

export default Item;
