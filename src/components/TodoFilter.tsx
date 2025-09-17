function TodoFilter({
  setFilter,
  currentFilter,
}: {
  setFilter: React.Dispatch<React.SetStateAction<'all' | 'active' | 'completed'>>;
  currentFilter: 'all' | 'active' | 'completed';
}) {
  const getFilterLabel = (filterType: string) => {
    switch (filterType) {
      case 'all':
        return '全部';
      case 'active':
        return '待完成';
      case 'completed':
        return '已完成';
      default:
        return '全部';
    }
  };

  return (
    <>
      {['all', 'active', 'completed'].map(filterType => (
        <button
          key={filterType}
          onClick={() => setFilter(filterType as 'all' | 'active' | 'completed')}
          className={filterType === currentFilter ? 'active' : ''}
        >
          {getFilterLabel(filterType)}
        </button>
      ))}
    </>
  );
}

export default TodoFilter;
