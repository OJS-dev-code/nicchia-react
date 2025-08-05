import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.find(item => 
        item.id === action.payload.id && item.color === action.payload.color
      );
      
      if (existingItem) {
        return state.map(item =>
          item.id === action.payload.id && item.color === action.payload.color
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        return [...state, action.payload];
      }
    
    case 'REMOVE_FROM_CART':
      return state.filter(item => 
        !(item.id === action.payload.id && item.color === action.payload.color)
      );
    
    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item.id === action.payload.id && item.color === action.payload.color
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
    
    case 'CLEAR_CART':
      return [];
    
    case 'LOAD_CART':
      return action.payload;
    
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [isLoading, setIsLoading] = useState(true);

  // 카트 데이터 불러오기 (로그인한 사용자만)
  useEffect(() => {
    const loadCart = async () => {
      try {
        const user = auth.currentUser;
        
        if (user && user.uid) {
          // 로그인된 사용자만 Firebase에서 불러오기
          try {
            const cartDoc = await getDoc(doc(db, 'carts', user.uid));
            if (cartDoc.exists()) {
              const cartData = cartDoc.data().items || [];
              dispatch({ type: 'LOAD_CART', payload: cartData });
            } else {
              // 문서가 존재하지 않으면 빈 카트로 시작
              dispatch({ type: 'LOAD_CART', payload: [] });
            }
          } catch (firebaseError) {
            console.error('Firebase에서 카트 불러오기 실패:', firebaseError);
            // Firebase 실패 시 빈 카트로 시작
            dispatch({ type: 'LOAD_CART', payload: [] });
          }
        } else {
          // 로그인하지 않은 사용자는 빈 카트로 시작
          dispatch({ type: 'LOAD_CART', payload: [] });
        }
      } catch (error) {
        console.error('카트 데이터 불러오기 실패:', error);
        // 오류 발생 시 빈 카트로 시작
        dispatch({ type: 'LOAD_CART', payload: [] });
      } finally {
        setIsLoading(false);
      }
    };

    // Firebase Auth가 초기화될 때까지 기다린 후 로드
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        // 로그인된 사용자만 카트 로드
        loadCart();
      } else {
        // 로그인하지 않은 사용자는 빈 카트로 시작
        dispatch({ type: 'LOAD_CART', payload: [] });
        setIsLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // 카트 데이터 저장 (로그인한 사용자만)
  const saveCart = async (cartData) => {
    try {
      const user = auth.currentUser;
      
      if (user && user.uid) {
        // 로그인된 사용자만 Firebase에 저장
        try {
          await setDoc(doc(db, 'carts', user.uid), {
            items: cartData,
            updatedAt: new Date()
          });
        } catch (firebaseError) {
          console.error('Firebase에 카트 저장 실패:', firebaseError);
          // Firebase 저장 실패 시에도 앱은 계속 작동하도록 함
        }
      } else {
        // 로그인하지 않은 사용자는 저장하지 않음
        console.log('로그인하지 않은 사용자 - 카트 저장 건너뜀');
      }
    } catch (error) {
      console.error('카트 데이터 저장 실패:', error);
    }
  };

  const addToCart = async (product) => {
    const newCart = cartReducer(cart, { type: 'ADD_TO_CART', payload: product });
    dispatch({ type: 'ADD_TO_CART', payload: product });
    await saveCart(newCart);
  };

  const removeFromCart = async (product) => {
    const newCart = cartReducer(cart, { type: 'REMOVE_FROM_CART', payload: product });
    dispatch({ type: 'REMOVE_FROM_CART', payload: product });
    await saveCart(newCart);
  };

  const updateQuantity = async (product) => {
    const newCart = cartReducer(cart, { type: 'UPDATE_QUANTITY', payload: product });
    dispatch({ type: 'UPDATE_QUANTITY', payload: product });
    await saveCart(newCart);
  };

  const clearCart = async () => {
    dispatch({ type: 'CLEAR_CART' });
    try {
      const user = auth.currentUser;
      if (user && user.uid) {
        // 로그인된 사용자만 Firebase에서 삭제
        try {
          await deleteDoc(doc(db, 'carts', user.uid));
        } catch (firebaseError) {
          console.error('Firebase에서 카트 삭제 실패:', firebaseError);
        }
      } else {
        // 로그인하지 않은 사용자는 삭제하지 않음
        console.log('로그인하지 않은 사용자 - 카트 삭제 건너뜀');
      }
    } catch (error) {
      console.error('카트 삭제 실패:', error);
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.discountRate > 0 ? item.discountedPrice : item.originalPrice;
      return total + (price * item.quantity);
    }, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      isLoading,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}; 