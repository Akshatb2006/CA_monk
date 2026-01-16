import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UIState {
    selectedBlogId: string | null;
    isCreateModalOpen: boolean;
}

const initialState: UIState = {
    selectedBlogId: null,
    isCreateModalOpen: false,
};

const uiSlice = createSlice({
    name: "ui",
    initialState,
    reducers: {
        setSelectedBlog: (state, action: PayloadAction<string | null>) => {
            state.selectedBlogId = action.payload;
        },
        openCreateModal: (state) => {
            state.isCreateModalOpen = true;
        },
        closeCreateModal: (state) => {
            state.isCreateModalOpen = false;
        },
    },
});

export const { setSelectedBlog, openCreateModal, closeCreateModal } = uiSlice.actions;
export default uiSlice.reducer;
