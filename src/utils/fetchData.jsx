export const fetchData = async () => {
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('Failed to load data.json');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};
