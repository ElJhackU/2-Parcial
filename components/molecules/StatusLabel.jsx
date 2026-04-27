export default function StatusLabel({ status = "active" }) {
  const labels = {
    active: "helper/note/active",
    future: "helper/note/future",
    completed: "helper/note/completed",
  };

  return (
    <p className="text-xs text-purple-500 font-semibold mb-1">
      ❖ {labels[status]}
    </p>
  );
}
