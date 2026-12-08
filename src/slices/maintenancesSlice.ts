import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { api } from '../api';
import type {
  MaintenanceCatalogDto,
  PaginatedMaintenanceResponse,
} from '../api/Api';

import { MOCK_MAINTENANCES } from '../data/mock';

// ========================================
// ИНТЕРФЕЙСЫ
// ========================================
export interface MaintenanceDto {
  id: number;
  title: string;
  description: string;
  image_url?: string;
  video_url?: string;
  speed_kmh: number;
  price_per_km: number;
  likes: number;
  is_mine?: number;
  is_liked?: number;
}

interface MaintenancesState {
  items: MaintenanceDto[];
  loading: boolean;
  error: string | null;
  isMockMode: boolean;
  filter: {
    from: number | null;
    to: number | null;
  };
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
  likedIds: number[];
}

const initialState: MaintenancesState = {
  items: [],
  loading: false,
  error: null,
  isMockMode: false,
  filter: { from: null, to: null },
  currentPage: 1,
  totalPages: 0,
  total: 0,
  limit: 10,
  likedIds: [],
};

// Флаг моков (если в .env нет VITE_USE_MOCKS — работает реальный API)
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';

// ========================================
// THUNK: ПОЛУЧИТЬ СПИСОК С ПАГИНАЦИЕЙ (единственный!)
// ========================================
export const getMaintenancesList = createAsyncThunk<
  PaginatedMaintenanceResponse,
  void,
  { state: { maintenances: MaintenancesState; user: { isAuthenticated: boolean } } }
>('maintenances/getList', async (_, { getState, rejectWithValue }) => {
  const state = getState();
  const { from, to } = state.maintenances.filter;
  const { currentPage, limit } = state.maintenances;
  const isGuest = !state.user.isAuthenticated;

  // ----- Моки -----
  if (USE_MOCKS) {
    let filtered = MOCK_MAINTENANCES;

    if (from !== null) {
      filtered = filtered.filter((item) => item.price_per_km >= Number(from));
    }
    if (to !== null) {
      filtered = filtered.filter((item) => item.price_per_km <= Number(to));
    }

    const start = (currentPage - 1) * limit;
    const end = start + limit;
    const paginatedItems = filtered.slice(start, end);

    // Приводим моки к MaintenanceCatalogDto (доопределяем status, created_at)
    return {
      items: paginatedItems.map((m) => ({
        ...m,
        status: 'published',
        created_at: '',
        published_at: null,
      })) as MaintenanceCatalogDto[],
      total: filtered.length,
      page: currentPage,
      limit: limit,
      total_pages: Math.ceil(filtered.length / limit),
    };
  }

  // ----- Реальный API -----
  try {
    const response = await api.api.listMaintenancesApiMaintenancesGet({
      tariff_from: from !== null ? Number(from) : undefined,
      tariff_to: to !== null ? Number(to) : undefined,
      page: currentPage,
      limit: limit,
    });
    return response.data;
  } catch {
    return rejectWithValue({ message: 'Сервер недоступен', isGuest });
  }
});

// ========================================
// THUNK: СОЗДАТЬ ЧЕРНОВИК
// ========================================
export const createMaintenance = createAsyncThunk<
  MaintenanceCatalogDto,
  {
    title: string;
    description: string;
    speed_kmh: number;
    price_per_km: number;
    image: File | null;
    video: File | null;
  },
  { rejectValue: { message: string; isGuest: boolean } }
>('maintenances/create', async (data, { rejectWithValue }) => {
  try {
    const response = await api.api.createMaintenanceApiMaintenancesPost({
      title: data.title,
      image: data.image,
      video: data.video,
    });
    return response.data;
  } catch {
    return rejectWithValue({ message: 'Сервер недоступен', isGuest: false });
  }
});

// ========================================
// THUNK: ОПУБЛИКОВАТЬ
// ========================================
export const publishMaintenance = createAsyncThunk<
  MaintenanceCatalogDto,
  { id: number; dto: { description: string; speed_kmh: number; price_per_km: number } },
  { rejectValue: { message: string; isGuest: boolean } }
>('maintenances/publish', async ({ id, dto }, { rejectWithValue }) => {
  try {
    const response = await api.api.publishMaintenanceApiMaintenancesMaintenanceIdPublishPut(
      id,
      dto
    );
    return response.data;
  } catch {
    return rejectWithValue({ message: 'Сервер недоступен', isGuest: false });
  }
});

// ========================================
// THUNK: УДАЛИТЬ
// ========================================
export const deleteMaintenance = createAsyncThunk<
  number,
  number,
  { rejectValue: { message: string; isGuest: boolean } }
>('maintenances/delete', async (id, { rejectWithValue }) => {
  try {
    await api.api.deleteMaintenanceApiMaintenancesMaintenanceIdDelete(id);
    return id;
  } catch {
    return rejectWithValue({ message: 'Сервер недоступен', isGuest: false });
  }
});

// ========================================
// THUNK: ЛАЙК
// ========================================
export const toggleLikeMaintenance = createAsyncThunk<
  { id: number; likes: number; liked: boolean },
  number,
  { rejectValue: { message: string; isGuest: boolean } }
>('maintenances/toggleLike', async (id, { rejectWithValue }) => {
  try {
    const response = await api.api.likeMaintenanceApiMaintenancesMaintenanceIdLikePost(id, {
      value: 1,
    });
    return response.data;
  } catch {
    return rejectWithValue({ message: 'Сервер недоступен', isGuest: false });
  }
});

// ========================================
// СЛАЙС
// ========================================
const maintenancesSlice = createSlice({
  name: 'maintenances',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<{ from: number | null; to: number | null }>) {
      state.filter = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    resetFilter(state) {
      state.items = [];
      state.loading = false;
      state.error = null;
      state.isMockMode = false;
      state.filter = { from: null, to: null };
      state.currentPage = 1;
      state.totalPages = 0;
      state.total = 0;
      state.likedIds = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getMaintenancesList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMaintenancesList.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items.map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          image_url: item.image_url ?? undefined,
          video_url: item.video_url ?? undefined,
          speed_kmh: item.speed_kmh,
          price_per_km: item.price_per_km,
          likes: item.likes,
          is_mine: item.is_mine ?? 0,
        }));
        state.total = action.payload.total;
        state.totalPages = action.payload.total_pages;
        state.currentPage = action.payload.page;
        state.isMockMode = USE_MOCKS;
      })
      .addCase(getMaintenancesList.rejected, (state, action) => {
        state.loading = false;
        const payload = action.payload as { message: string; isGuest: boolean } | undefined;
        if (payload?.isGuest) {
          state.isMockMode = true;
          state.error = null;
        } else {
          state.error = payload?.message ?? 'Ошибка загрузки';
        }
      })

      .addCase(createMaintenance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createMaintenance.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push({
          id: action.payload.id,
          title: action.payload.title,
          description: action.payload.description,
          image_url: action.payload.image_url ?? undefined,
          video_url: action.payload.video_url ?? undefined,
          speed_kmh: action.payload.speed_kmh,
          price_per_km: action.payload.price_per_km,
          likes: action.payload.likes,
          is_mine: action.payload.is_mine ?? 0,
        });
      })
      .addCase(createMaintenance.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as { message: string })?.message ?? 'Ошибка создания';
      })

      .addCase(publishMaintenance.pending, (state) => {
        state.loading = true;
      })
      .addCase(publishMaintenance.fulfilled, (state, action) => {
        state.loading = false;
        const idx = state.items.findIndex((i) => i.id === action.payload.id);
        if (idx >= 0) {
          state.items[idx] = {
            ...state.items[idx],
            ...action.payload,
            image_url: action.payload.image_url ?? undefined,
            video_url: action.payload.video_url ?? undefined,
          };
        }
      })
      .addCase(publishMaintenance.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as { message: string })?.message ?? 'Ошибка публикации';
      })

      .addCase(deleteMaintenance.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload);
      })

      .addCase(toggleLikeMaintenance.fulfilled, (state, action) => {
        const item = state.items.find((i) => i.id === action.payload.id);
        if (item) {
          item.likes = action.payload.likes;
          if (action.payload.liked) {
            if (!state.likedIds.includes(item.id)) state.likedIds.push(item.id);
          } else {
            state.likedIds = state.likedIds.filter((id) => id !== item.id);
          }
        }
      });
  },
});

export const { setFilter, setCurrentPage, resetFilter } = maintenancesSlice.actions;
export default maintenancesSlice.reducer;