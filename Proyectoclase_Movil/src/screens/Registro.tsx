import { View, StyleSheet, Alert } from "react-native";
import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInput";
import { useState } from "react";

export default function Register({navigation}: any) {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    

    const handleOnChangeEmail = (emai: string) => {
        setemail(emai);
        
    }

    const handleOnChangePassword = (pass: string) => {
        setpassword(pass);
        
    }
const handleLogin = () =>{
    try {
    if (!email || !password) {
        Alert.alert("Error", "Por favor complete todos los campos");
        return;
    }
    navigation.navigate("LoginScreen", {correo:email});
} catch (error: any) {
    
}
}

    return (
        
        <View style={styles.container}>
            <View style={styles.item}>
                <CustomInput 
                    title="Ingrese su correo de usuario"
                    value={email}
                    type="email"
                    onChange={handleOnChangeEmail}
                />

                <CustomInput 
                    title="Ingrese su contraseña de usuario"
                    value={password}
                    type="password"
                    onChange={handleOnChangePassword}
                />
            </View>

            <View style={styles.item}>
                <CustomButton 
                    title="Registro"
                    onPress={handleLogin}
                />
            </View> 
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#73be1dff',
    padding: 20,
  },
  
  
  item: {
    marginVertical: 10, 
    width: '70%', 
  },
  
  backgroundCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    width: '85%',
    shadowColor: '#e3c0c0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
});