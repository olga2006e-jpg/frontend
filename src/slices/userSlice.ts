import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { MOCK_USER } from '../data/mock'; // ✅ Импортируем мокового юзера

interface UserState {
  isAuthenticated: boolean;
  username: string | null;
  error: string | null;
}

const initialState: UserState = {
  isAuthenticated: false,
  username: null,
  error: null,
};

// ✅ Обновлённый thunk с поддержкой моков
export const loginUser = createAsyncThunk<
  { username: string },
  { username: string; password: string },
  { rejectValue: string }
>('user/login', async ({ username, password }, { rejectWithValue }) => {
  try {
    // Пытаемся войти через реальный API
    await axios.post('/api/users/login', { username, password }, { withCredentials: true });
    return { username };
  } catch (err) {
    // Если API недоступен или вернул ошибку — пробуем мок
    if (username === MOCK_USER.username && password === MOCK_USER.password) {
      console.log('🔑 Авторизация через mock-пользователя');
      return { username: MOCK_USER.username };
    }
    
    // Если и мок не подошёл — возвращаем ошибку
    return rejectWithValue('Неверный логин или пароль');
  }
});

export const logoutUser = createAsyncThunk<void, void>(
  'user/logout',
  async () => {
    try {
      await axios.post('/api/users/logout', {}, { withCredentials: true });
    } catch {
      // Игнорируем ошибку сети при выходе
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginSuccess(state, action) {
      state.isAuthenticated = true;
      state.username = action.payload.username;
      state.error = null;
    },
    logoutSuccess(state) {
      state.isAuthenticated = false;
      state.username = null;
      state.error = null;
    },
    loginFailure(state, action) {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.username = action.payload.username;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload ?? 'Ошибка входа';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.username = null;
      });
  },
});

export const { loginSuccess, logoutSuccess, loginFailure } = userSlice.actions;
export default userSlice.reducer;