import React, { useState } from "react";
import {
    CheckboxGroup, Checkbox, CheckboxLabel, CheckboxIndicator, CheckboxIcon, Box, Button, Text, Link, Icon, Pressable, RadioGroup,
    Radio, RadioIndicator, RadioIcon, RadioLabel, HStack, Select, Slider, Switch, Textarea, TextareaInput, FormControl,
} from "@gluestack-ui/themed";
import { CheckIcon, ExternalLinkIcon, CircleIcon, ChevronDownIcon, } from "lucide-react-native";

import { ScrollView } from "react-native";
import ResumenFormulario from "./ResumenFormulario";

export default function Pantalla() {
    const [selectedValues, setSelectedValues] = useState([]);
    const [presionado, setPresionado] = useState(false);
    const [gender, setGender] = useState("");
    const [selectValue, setSelectValue] = useState("opt1");
    const [sliderValue, setSliderValue] = useState(50);
    const [switchValue, setSwitchValue] = useState(false);
    const [textAreaValue, setTextAreaValue] = useState("");

    return (
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
            <Box p="$4">
                {/*CheckBoxGroup*/}
                <Text bold size="lg" mb="$4">
                    Seleccionar intereses
                </Text>

                <CheckboxGroup
                    value={selectedValues}
                    onChange={setSelectedValues}
                    accessibilityLabel="Grupo de intereses"
                >
                    <Box flexDirection="row" flexWrap="wrap" justifyContent="space-between">
                        <Box width="48%" mb="$2">
                            <Checkbox value="Música">
                                <CheckboxIndicator mr="$2">
                                    <CheckboxIcon as={CheckIcon} />
                                </CheckboxIndicator>
                                <CheckboxLabel>Música</CheckboxLabel>
                            </Checkbox>
                        </Box>

                        <Box width="48%" mb="$2">
                            <Checkbox value="Deportes">
                                <CheckboxIndicator mr="$2">
                                    <CheckboxIcon as={CheckIcon} />
                                </CheckboxIndicator>
                                <CheckboxLabel>Deportes</CheckboxLabel>
                            </Checkbox>
                        </Box>

                        <Box width="48%" mb="$2">
                            <Checkbox value="Tecnología">
                                <CheckboxIndicator mr="$2">
                                    <CheckboxIcon as={CheckIcon} />
                                </CheckboxIndicator>
                                <CheckboxLabel>Tecnología</CheckboxLabel>
                            </Checkbox>
                        </Box>

                        <Box width="48%" mb="$2">
                            <Checkbox value="Arte">
                                <CheckboxIndicator mr="$2">
                                    <CheckboxIcon as={CheckIcon} />
                                </CheckboxIndicator>
                                <CheckboxLabel>Arte</CheckboxLabel>
                            </Checkbox>
                        </Box>
                    </Box>
                </CheckboxGroup>

                {/*Link*/}
                <Text bold size="lg" mt="$6" mb="$4">
                    Enlace
                </Text>

                <Box alignItems="center">
                    <Link
                        href="https://aguascalientes.tecnm.mx/"
                        isExternal
                        accessibilityRole="link"
                    >
                        <Box flexDirection="row" alignItems="center">
                            <Icon as={ExternalLinkIcon} mr="$2" />
                            <Text color="$blue600" underline>
                                Ir a Instituto Tecnológico de Aguascalientes
                            </Text>
                        </Box>
                    </Link>
                </Box>

                {/*Pressable*/}
                <Text bold size="lg" mt="$6" mb="$4">
                    Botón interactivo
                </Text>

                <Box alignItems="center">
                    <Pressable
                        onPress={() => setPresionado(!presionado)}
                        accessibilityRole="button"
                    >
                        {({ pressed }) => (
                            <Text
                                color={pressed || presionado ? "$red600" : "$blue600"}
                                fontWeight="bold"
                                fontSize="$lg"
                            >
                                {pressed || presionado ? "¡Presionado!" : "Presióname"}
                            </Text>
                        )}
                    </Pressable>
                </Box>

                {/*RadioGroup*/}
                <Text bold size="lg" mt="$6" mb="$4">
                    Seleccionar género
                </Text>

                <RadioGroup value={gender} onChange={setGender} accessibilityLabel="Género">
                    <HStack space="lg" alignItems="center">
                        <Radio value="Femenino">
                            <RadioIndicator mr="$2">
                                <RadioIcon as={CircleIcon} color="$black" />
                            </RadioIndicator>
                            <RadioLabel>Femenino</RadioLabel>
                        </Radio>

                        <Radio value="Masculino">
                            <RadioIndicator mr="$2">
                                <RadioIcon as={CircleIcon} color="$black" />
                            </RadioIndicator>
                            <RadioLabel>Masculino</RadioLabel>
                        </Radio>

                        <Radio value="Otro">
                            <RadioIndicator mr="$2">
                                <RadioIcon as={CircleIcon} color="$black" />
                            </RadioIndicator>
                            <RadioLabel>Otro</RadioLabel>
                        </Radio>
                    </HStack>
                </RadioGroup>

                {/*Select*/}
                <Text bold size="lg" mt="$6" mb="$4">
                    Seleccionar una opcion
                </Text>

                <FormControl>
                    <Select selectedValue={selectValue} onValueChange={setSelectValue}>
                        <Select.Trigger>
                            <Select.Input placeholder="Seleccionar..." />
                            <Select.Icon as={ChevronDownIcon} />
                        </Select.Trigger>
                        <Select.Portal>
                            <Select.Backdrop />
                            <Select.Content>
                                <Select.DragIndicatorWrapper>
                                    <Select.DragIndicator />
                                </Select.DragIndicatorWrapper>
                                <Select.Item label="Opción 1" value="Opción 1" />
                                <Select.Item label="Opción 2" value="Opción 2" />
                                <Select.Item label="Opción 3" value="Opción 3" />
                            </Select.Content>
                        </Select.Portal>
                    </Select>
                </FormControl>

                {/*Slider*/}
                <Text bold size="lg" mt="$6" mb="$4">
                    Seleccionar un valor
                </Text>

                <FormControl>
                    <FormControl.Label>
                        <Text>Valor actual: {sliderValue}</Text>
                    </FormControl.Label>

                    <Box width="100%" mt="$2">
                        <Slider
                            minValue={0}
                            maxValue={100}
                            value={sliderValue}
                            onChange={setSliderValue}
                        >
                            <Slider.Track h="$1" bg="$gray300">
                                <Slider.FilledTrack bg="$black" />
                            </Slider.Track>
                            <Slider.Thumb />
                        </Slider>
                    </Box>
                </FormControl>

                {/*Switch*/}
                <Text bold size="lg" mt="$6" mb="$4">
                    Estado
                </Text>

                <FormControl>
                    <HStack alignItems="center" justifyContent="space-between">
                        <Text>{switchValue ? "Activado" : "Desactivado"}</Text>
                        <Switch value={switchValue} onValueChange={setSwitchValue} />
                    </HStack>
                </FormControl>

                {/*Textarea*/}
                <Text bold size="lg" mt="$6" mb="$4">
                    Comentarios
                </Text>

                <FormControl>
                    <Textarea size="md" isReadOnly={false} isInvalid={false} isDisabled={false} className="w-64">
                        <TextareaInput placeholder="Escribe aquí..." value={textAreaValue} onChangeText={setTextAreaValue} />
                    </Textarea>
                </FormControl>

                {/*Resumen del Formulario*/}
                <ResumenFormulario
                    selectedValues={selectedValues}
                    gender={gender}
                    selectValue={selectValue}
                    sliderValue={sliderValue}
                    switchValue={switchValue}
                    textAreaValue={textAreaValue}
                />

                <Button mt="$6" mb="$10" bg="#0a4a75" borderRadius="$md" onPress={() => alert("Formulario enviado")}>
                    <Text color="$white" fontWeight="bold">
                        Enviar
                    </Text>
                </Button>
            </Box>
        </ScrollView>
    );
}