import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

const Test = () => {

  const testFirestore = async () => {
    try {
      await addDoc(collection(db, "test"), {
        message: "Firestore is working!",
        createdAt: new Date()
      });

      alert("Data added successfully!");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Firestore Test</h2>
      <button onClick={testFirestore}>
        Test Firestore
      </button>
    </div>
  );
};

export default Test;