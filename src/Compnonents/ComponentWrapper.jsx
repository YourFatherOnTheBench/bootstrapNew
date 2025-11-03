import "./ComponentWrapper.css";

function ComponentWrapper(props) {
    const classes = 'wrapper ' + props.className;

  return (
    <div className={classes}>
      {props.children}
    </div>
  );
}
export default ComponentWrapper;