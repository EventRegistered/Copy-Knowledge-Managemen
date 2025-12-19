interface Props {
  page: number;
  total: number;
  limit: number;
  onChange: (page: number) => void;
}

export const Pagination: React.FC<Props> = ({
  page,
  total,
  limit,
  onChange,
}) => {
  const pages = Math.ceil(total / limit);

  if (pages <= 1) return null;

  return (
    <div style={{ marginTop: 16 }}>
      {Array.from({ length: pages }).map((_, i) => (
        <button
          key={i}
          disabled={page === i + 1}
          onClick={() => onChange(i + 1)}
          style={{ marginRight: 4 }}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};
