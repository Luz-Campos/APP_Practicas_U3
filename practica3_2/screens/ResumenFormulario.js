import React from "react";
import { Box, Text } from "@gluestack-ui/themed";

export default function ResumenFormulario({ selectedValues, gender, selectValue, sliderValue, switchValue, textAreaValue, }) {
    return (
        <Box mt="$6" p="$4" borderWidth={1} borderColor="$gray300" borderRadius="$md">
            <Text bold size="lg" mb="$2">
                Resumen del formulario
            </Text>

            <Text mb="$1" bold>
                Intereses seleccionados:
            </Text>
            {selectedValues.length > 0 ? (
                selectedValues.map((item, index) => (
                    <Text key={index} ml="$2">
                        • {item}
                    </Text>
                ))
            ) : (
                <Text ml="$2">No seleccionados</Text>
            )}

            <Text mt="$3">
                <Text bold>Género: </Text>
                {gender || "No seleccionado"}
            </Text>

            <Text mt="$2">
                <Text bold>Opción seleccionada: </Text>
                {selectValue}
            </Text>

            <Text mt="$2">
                <Text bold>Valor del slider: </Text>
                {sliderValue}
            </Text>

            <Text mt="$2">
                <Text bold>Switch: </Text>
                {switchValue ? "Activado" : "Desactivado"}
            </Text>

            <Text mt="$2" bold>
                Comentarios:
            </Text>
            <Text ml="$2">{textAreaValue || "Sin comentarios"}</Text>
        </Box>
    );
}