import { View, StyleSheet } from "react-native";
import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInput";
import { useState } from "react";

export default function Login() {
    const [email, setemail] = useState("");
    const [registro, setregistro] = useState("");

    return (
        <View style={styles.container}>
            <View style={styles.item}>
                <CustomInput 
                    title="Hola"
                    value={email}
                    type="password"
                    onChange={setemail}
                />
            </View>

            <View style={styles.item}>
                <CustomButton 
                    title="Iniciar Sesion"
                    onPress={() => {}}
                />
            </View>

            <View style={styles.item}>
                <CustomButton 
                    title="Registrarme" 
                    onPress={() => {}}
                    variant="secondary"
                />
            </View>

            {/*
            <View style={styles.item}>
                <CustomInput 
                    title="Hola"
                    value={registro} 
                    type="email" 
                    onChange={setregistro} 
                />
            </View>
            */}

            <View style={styles.item}>
                <CustomButton 
                    title="Cambiar contraseña" 
                    onPress={() => {}}
                    variant="tertiary"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    item: {
        marginVertical: 2, // separa cada input/botón
    },
});
