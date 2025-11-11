import { Component } from "react";
import Item from "./Item";
import { uniqueId } from "lodash";
import classNames from "classnames";

class TodoBox extends Component {
  constructor(props) {
    super(props);

    this.state = {
      userInput: "",
      list: [],
    };
  }

  updateInput(value) {
    this.setState({
      userInput: value,
    });
  }

  addItem(event) {
    event.preventDefault();

    if (!this.state.userInput.trim()) return;

    const userInput = {
      id: uniqueId(),
      value: this.state.userInput,
    };

    this.setState({
      list: [userInput, ...this.state.list],
      userInput: "",
    });
  }

  deleteItem(key) {
    const updateList = this.state.list.filter((item) => item.id !== key);

    this.setState({
      list: updateList,
    });
  }

  render() {
    return (
      <div>
        <div className="mb-3">
          <form className="d-flex" onSubmit={(event) => this.addItem(event)}>
            <div className="me-3">
              <input
                type="text"
                value={this.state.userInput}
                required
                className="form-control"
                placeholder="I am going..."
                onChange={(event) => this.updateInput(event.target.value)}
              />
            </div>
            <button type="submit" className={classNames("btn", "btn-primary")}>
              add
            </button>
          </form>
        </div>
        {this.state.list.map((item) => (
          <Item
            key={item.id}
            task={item}
            onRemove={(id) => this.deleteItem(id)}
          />
        ))}
      </div>
    );
  }
}

export default TodoBox;
