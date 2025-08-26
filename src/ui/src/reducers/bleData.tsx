import { createSlice } from "@reduxjs/toolkit"

interface BleDataState {
    value: {
        temperature: number;
        humidity: number;
        relay_state: number;
    },
}

const initialState = { value: {
        temperature: 0,
        humidity: 0,
        relay_state: 0
    } } satisfies BleDataState as BleDataState;

const BleDataSlice = createSlice({
    name: "bleData",
    initialState,
    reducers: {

        setBLEData(state, action) {
            const value = {...state.value, ...action.payload }
            state = {...state, value}
            return state;
        },
        
        resetBLEData(state, action) {
            state = { ...initialState }
            return state;
        }
    }
});

const { actions, reducer } = BleDataSlice;

export const bleDataActions = actions;

export default reducer;