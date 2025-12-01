import { Text, View, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  
  const [appStarted, setAppStarted] = useState(false);


  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [age, setAge] = useState<string>("");

  const [showForm, setShowForm] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState("");

  const [editUser, setEditUser] = useState<any>(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editAge, setEditAge] = useState("");

  const [users, setUsers] = useState([
    { id: 1, name: "Олена Коваль", email: "olena@example.com", age: 28 },
    { id: 2, name: "Петро Сидоренко", email: "petro@example.com", age: 32 },
  ]);


  const addUser = () => {
    const numericAge = parseInt(age);
    const isAgeValid = !isNaN(numericAge) && numericAge > 0 && numericAge < 150;

    if (name.trim() !== "" && email.trim() !== "" && isAgeValid) {
      const newUser = {
        id: Date.now(),
        name,
        email,
        age: numericAge,
      };
      setUsers([...users, newUser]);
      setName("");
      setEmail("");
      setAge("");
    }
  };

  const startEditUser = (user: any) => {
    setEditUser(user);
    setEditName(user.name);
    setEditEmail(user.email);
    setEditAge(user.age.toString());
  };

  const saveEdit = () => {
    const numAge = parseInt(editAge);

    if (!editName || !editEmail || isNaN(numAge)) {
      alert("Невірні дані");
      return;
    }

    setUsers(
      users.map((e) =>
        e.id === editUser.id ? { ...e, name: editName, email: editEmail, age: numAge } : e
      )
    );

    setEditUser(null);
    setEditName("");
    setEditEmail("");
    setEditAge("");
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredUsers = users.filter(user => {
    const name = user.name.toLowerCase();
    const email = user.email.toLowerCase();
    return name.includes(normalizedQuery) || email.includes(normalizedQuery);
  });

  
  if (!appStarted) {
    return (
      <SafeAreaView style={styles.startContainer}>
        <TouchableOpacity 
          style={styles.bigStartButton} 
          onPress={() => setAppStarted(true)}
        >
          <Text style={styles.bigButtonText}>Додати користувачів</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        
       
        <TouchableOpacity onPress={() => setAppStarted(false)} style={styles.backButton}>
          <Text style={{color: '#007AFF', fontSize: 16}}>← На головну</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Додати користувача</Text>

        <TouchableOpacity
          onPress={() => setShowForm(!showForm)}
          style={[styles.button, { backgroundColor: "#34C759", marginBottom: 15 }]}
        >
          <Text style={styles.buttonText}>
            {showForm ? "Приховати форму" : "Показати форму"}
          </Text>
        </TouchableOpacity>

        {showForm && (
          <>
            <TextInput
              style={styles.input}
              placeholder="Введіть ім'я користувача"
              value={name}
              placeholderTextColor="#888"
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Введіть email користувача"
              placeholderTextColor="#888"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholderTextColor="#888"
              placeholder="Введіть вік користувача"
              value={age}
              onChangeText={setAge}
              keyboardType="numeric"
            />
            <TouchableOpacity onPress={addUser} style={styles.button}>
              <Text style={styles.buttonText}>Додати користувача</Text>
            </TouchableOpacity>
          </>
        )}

        <TextInput
          style={[styles.input, { marginTop: 15 }]}
          placeholder="Пошук за ім'ям або email"
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <Text style={styles.listTitle}>
          Список користувачів: {filteredUsers.length}
        </Text>

        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.userCard}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userEmail}>{item.email}</Text>
              <Text style={styles.userAge}>Вік: {item.age}</Text>

              <TouchableOpacity
                onPress={() => startEditUser(item)}
                style={[styles.buttonEdit, { marginTop: 10 }]}
              >
                <Text style={[styles.buttonText]}>Редагувати</Text>
              </TouchableOpacity>
            </View>
          )}
        />

        {editUser && (
          <View style={{ marginTop: 20 }}>
            <TextInput
              style={styles.input}
              value={editName}
              onChangeText={setEditName}
              placeholder="Ім'я"
              placeholderTextColor="#888"
            />
            <TextInput
              style={styles.input}
              value={editEmail}
              onChangeText={setEditEmail}
              placeholder="Email"
              placeholderTextColor="#888"
            />
            <TextInput
              style={styles.input}
              value={editAge}
              onChangeText={setEditAge}
              placeholder="Вік"
              placeholderTextColor="#888"
              keyboardType="numeric"
            />
            <TouchableOpacity onPress={saveEdit} style={styles.button}>
              <Text style={styles.buttonText}>Зберегти зміни</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  
  startContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  bigStartButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  bigButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    marginBottom: 10,
    padding: 5,
  },


  title: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: "#F7F7F7",
    color: "#000",
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  buttonEdit: {
    backgroundColor: "#ff0000",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  listTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
  },
  userCard: {
    backgroundColor: "#EFEFEF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: "700",
  },
  userEmail: {
    fontSize: 14,
    color: "#555",
  },
  userAge: {
    fontSize: 14,
    marginTop: 4,
    fontWeight: "500",
  },
});