import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCategoryColor, getDate, getId } from "../helper";

const { createContext, useContext, useState, useEffect } = require("react");

export const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expense, setExpense] = useState([]);
  const [isLoding, setIsLoading] = useState(true);

  //Gt data from Storage
  useEffect(() => {
    const getData = async () => {
      try {
        const storeExpenses = await AsyncStorage.getItem("expenseList");
        if (storeExpenses !== null) {
          setExpense(JSON.parse(storeExpenses));
        }
      } catch (error) {
        console.error("failed to load expenses from storage ");
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, []);
  //save data from storage
  useEffect(() => {
    if (!isLoding) {
      const saveExpenses = async () => {
        try {
          await AsyncStorage.setItem("expenseList", JSON.stringify(expense));
        } catch (error) {
          console.error("Failed to save expenses", error);
        }
      };
      saveExpenses();
    }
  }, [expense]);

  const addExpense = (item) => {
    const newExpense = {
      id: getId(),
      title: item.title,
      amount: Number(item.amount),
      category: item.category.name,
      date: getDate(),
      color: getCategoryColor(item.category.color),
      icon: item.category.icon,
      //console.log();
    };
    setExpense([...expense, newExpense]);
  };

  return (
    <ExpenseContext.Provider value={{ expense, addExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpense = () => useContext(ExpenseContext);
