import React, { createContext, useContext, useEffect, useReducer } from 'react';
export const CROPS = {
    wheat: { id: 'wheat', name: 'Пшеница', rarity: 'common', baseCost: 10, salePrice: 25, baseGrowthTime: 60000 },
    corn: { id: 'corn', name: 'Кукуруза', rarity: 'common', baseCost: 15, salePrice: 35, baseGrowthTime: 90000 },
    tomato: { id: 'tomato', name: 'Помидор', rarity: 'common', baseCost: 20, salePrice: 50, baseGrowthTime: 120000 },
    carrot: { id: 'carrot', name: 'Морковь', rarity: 'common', baseCost: 25, salePrice: 60, baseGrowthTime: 150000 },
    potato: { id: 'potato', name: 'Картофель', rarity: 'common', baseCost: 30, salePrice: 75, baseGrowthTime: 180000 },
    strawberry: { id: 'strawberry', name: 'Клубника', rarity: 'uncommon', baseCost: 40, salePrice: 100, baseGrowthTime: 240000 },
};

const createInitialGrid = (gridSize = 3) => {
    const cells = [];
    for (let i = 0; i < gridSize * gridSize; i++) {
        cells.push({
            id: `cell-${i}`,
            crop: null,
            isEmpty: true,
            plantedTime: null,
        });
    }
    return cells;
};

const initialState = {
    grid: createInitialGrid(3),
    player: {
        money: 100,
        level: 1,
        inventory: {} 
    },
    gridSize: 3
    };

 const gameReducer = (state, action) => {
    switch (action.type) {
        case 'PLANT_CROP':
            const { cellId, cropType } = action.payload;
            const newGrid = state.grid.map(cell => 
                cell.id === cellId 
                ? { ...cell, crop: { type: cropType, startTime: Date.now() }, isEmpty: false }
                : cell
            )
            return { ...state, grid: newGrid, player: { ...state.player, money: state.player.money - CROPS[cropType].baseCost } };
        default:
            return state;
    }
};