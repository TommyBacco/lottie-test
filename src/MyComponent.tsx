// TODO: implement your component here

export interface MyComponentProps {
  label?: string;
}

export function MyComponent({ label = "Hello, world!" }: MyComponentProps) {
  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        border: "2px dashed #ccc",
        borderRadius: "8px",
        display: "inline-block",
      }}
    >
      <p style={{ margin: 0, color: "#555" }}>
        ✏️ <em>Replace this placeholder with your component</em>
      </p>
      <p style={{ margin: "0.5rem 0 0", fontWeight: "bold" }}>{label}</p>
    </div>
  );
}
