import React from "react";
import { createUseStyles } from "react-jss";

const useStyles = createUseStyles({
  page: { minHeight: "100vh", display: "grid", placeItems: "center", background: "#1e293b", color: "#f1f5f9" },
  card: { padding: 24, borderRadius: 12, background: "#334155", textAlign: "center" },
  button: { marginTop: 16, padding: "10px 20px", borderRadius: 8 }
});

export default function App(){
  const classes = useStyles();
  return (
    <div className={classes.page}>
      <div className={classes.card}>
        <h1>Hello React + JSS</h1>
        <p>Your page is ready!</p>
        <button className={classes.button}>Click me</button>
      </div>
    </div>
  );
}
