const stateStyle = {
  loading: 'bg-blue-50 text-blue-700',
  error: 'bg-red-50 text-red-700',
  empty: 'bg-grey-50 text-grey-700',
  success: 'bg-green-50 text-green-700',
};

export default function UIState({ type, message }) {
  return (
    <div
      className={`rounded-xl p-6 text-center text-sm font-medium ${stateStyle[type]}`}
    >
      {message}
    </div>
  );
}
