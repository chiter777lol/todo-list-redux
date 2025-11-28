const API_URL = 'http://localhost:3003/todos';

const fetchApi = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

export const fetchTodos = async (searchPhrase = '', isAlphabetSorting = false) => {
  const sortingParams = isAlphabetSorting
    ? '_sort=title&_order=asc'
    : '_sort=id&_order=desc';

  const url = `${API_URL}?${sortingParams}&title_like=${encodeURIComponent(searchPhrase)}`;
  return fetchApi(url);
};

export const createTodo = async (todo) => {
  return fetchApi(API_URL, {
    method: 'POST',
    body: JSON.stringify(todo),
  });
};

export const updateTodo = async (todo) => {
  return fetchApi(`${API_URL}/${todo.id}`, {
    method: 'PATCH',
    body: JSON.stringify(todo),
  });
};

export const deleteTodo = async (id) => {
  return fetchApi(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
};
