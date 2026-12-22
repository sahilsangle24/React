import React, { Component } from "react";

export default class LifeCycle extends Component {
  constructor() {
    super();
    console.log("I am a constructor method");
    this.state = {
      count: 0,
      colorValue: "blue",
    };
  }

  static getDerivedStateFromProps(props, state) {
    console.log(props);
    console.log(state);
    state.colorValue = props.colorValue;
    console.log("i am a getderivedfromprops");
  }

  shouldComponentUpdate() {
    return false;
    //return false;
  }

//   componentWillUnmount() {
//     alert("tata bye bye buddy");
//   }

  render() {
    console.log("i am a render method");
    return (
      <div>
        <h1>Count: {this.state.count}</h1>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Add
        </button>
        <h1>My Fav color is {this.state.colorValue}</h1>
      </div>
    );
  }

  componentDidMount() {
    console.log("i am a component did mount");
  }

  componentDidUpdate() {
    console.log("i am a component did update");
  }
}
