// import { Api, HttpClient } from './Api';

// const httpClient = new HttpClient({
//   baseURL: '',
//   withCredentials: true,
// });

// export const api = new Api(httpClient);

// export * from './Api';



import { Api, HttpClient } from './Api';

const httpClient = new HttpClient({
  baseURL: '/api', // ✅ Относительный путь: работает и на localhost, и на IP телефона
  withCredentials: true,
});

export const api = new Api(httpClient);

export * from './Api';