import React, { useState } from "react";
import {
    Box, Text, Button, ButtonText, ButtonIcon, Card,
    Badge, BadgeText, BadgeIcon, Toast, ToastTitle, useToast,
    Image, HStack, VStack, Center, Modal, ModalBackdrop,
    ModalContent, ModalHeader, ModalCloseButton, ModalBody,
    ModalFooter, Pressable, ScrollView
} from "@gluestack-ui/themed";
import { ShoppingBag, ShoppingCart, Star, XCircle } from "lucide-react-native";

const DisplayScreen = () => {
    const toast = useToast();
    const [carrito, setCarrito] = useState([]);
    const [mostrarCarrito, setMostrarCarrito] = useState(false);

    // Productos disponibles
    const productos = [
        {
            id: 1,
            nombre: "Camisa azul",
            talla: "M",
            stock: 10,
            imagen: "https://michelblanc.mx/cdn/shop/files/UEjYit78ssz645mdzLvqOMnH4Q-Kj8XSLRHbIs8Rlu8__plaintext_638308304544971689.jpg?v=1695239924",
        },
        {
            id: 2,
            nombre: "Pantalón de mezclilla",
            talla: "L",
            stock: 7,
            imagen: "https://amigosafety.com/images/productos/1680213793_PANTALON%20FRENTE.png",
        },
        {
            id: 3,
            nombre: "Sudadera deportiva",
            talla: "XL",
            stock: 0,
            imagen: "https://www.score.com.mx/web/image/product.template/13337/image_1024?unique=830285b",
        },
        {
            id: 4,
            nombre: "Vestido casual",
            talla: "S",
            stock: 12,
            imagen: "https://i5.walmartimages.com/asr/3d2fbf5c-92be-4c98-a264-37cdab15724b.30584e0b29d6db3b415dd53a8e2ba4fc.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF",
        },
        {
            id: 5,
            nombre: "Playera básica",
            talla: "M",
            stock: 20,
            imagen: "https://www.mecanicojeans.mx/cdn/shop/files/WhatsAppImage2025-05-26at1.12.16PM_720x@2x.jpg?v=1748292239",
        },
        {
            id: 6,
            nombre: "Chaqueta de mezclilla",
            talla: "L",
            stock: 4,
            imagen: "https://i5.walmartimages.com/asr/9e13abfa-2e8a-49e1-85e4-dc7a29e12dcf.6f7d6a10ea4bb12f90e13ec7ea524f5b.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF",
        },
    ];

    // 🔹 Agregar producto al carrito
    const agregarAlCarrito = (producto) => {
        setCarrito([...carrito, producto]);

        toast.show({
            placement: "bottom",
            render: ({ id }) => (
                <Toast nativeID={`toast-${id}`} action="success" variant="solid">
                    <ToastTitle>{`${producto.nombre} agregado al carrito`}</ToastTitle>
                </Toast>
            ),
        });
    };

    return (
        <Box flex={1} bg="#e8f0f7" p="$5">
            {/* 🔹 Envolvemos todo con ScrollView para permitir desplazamiento */}
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Encabezado con título e ícono de carrito */}
                <HStack justifyContent="space-between" alignItems="center" mb="$4">
                    <Text fontSize="$2xl" fontWeight="$bold" color="#0a4a75">
                        Boutique Campos
                    </Text>
                    <Pressable onPress={() => setMostrarCarrito(true)}>
                        <HStack alignItems="center" space="xs">
                            <ShoppingCart size={28} color="#0a4a75" />
                            <Badge
                                bg="#0a4a75"
                                borderRadius="$full"
                                px="$2"
                                py="$1"
                                alignItems="center"
                                justifyContent="center"
                            >
                                <BadgeText color="white" fontWeight="$bold">
                                    {carrito.length}
                                </BadgeText>
                            </Badge>
                        </HStack>
                    </Pressable>
                </HStack>

                {/* Tarjeta de producto principal */}
                <Card p="$4" mb="$5" borderRadius="$2xl" borderColor="#b0c4de">
                    <VStack space="md" alignItems="center">
                        <Image
                            source={{ uri: productos[0].imagen }}
                            alt={productos[0].nombre}
                            style={{ width: 230, height: 230, borderRadius: 12 }}
                        />
                        <Text fontSize="$xl" fontWeight="$bold" color="$black">
                            {productos[0].nombre}
                        </Text>
                        <Text color="$coolGray600" textAlign="center">
                            Moderna, fresca y elegante para cualquier ocasión.
                        </Text>

                        <HStack space="md" mt="$3">
                            <Button bg="#0a4a75" onPress={() => agregarAlCarrito(productos[0])}>
                                <ButtonIcon as={ShoppingBag} mr="$2" />
                                <ButtonText>Agregar al carrito</ButtonText>
                            </Button>

                            <Button variant="outline" borderColor="#0a4a75">
                                <ButtonIcon as={Star} mr="$2" color="#0a4a75" />
                                <ButtonText color="#0a4a75">Favorito</ButtonText>
                            </Button>
                        </HStack>
                    </VStack>
                </Card>

                {/* Tabla de productos */}
                <Card p="$4" borderRadius="$2xl" borderColor="#b0c4de">
                    <Text fontWeight="$bold" mb="$3" textAlign="center" color="#0a4a75">
                        Inventario de Productos
                    </Text>

                    {/* Encabezado */}
                    <HStack borderBottomWidth="$1" borderBottomColor="#cbd5e1" pb="$2">
                        <Text flex={1} textAlign="center" fontWeight="$bold">
                            Producto
                        </Text>
                        <Text flex={1} textAlign="center" fontWeight="$bold">
                            Talla
                        </Text>
                        <Text flex={1} textAlign="center" fontWeight="$bold">
                            Stock
                        </Text>
                        <Text flex={1} textAlign="center" fontWeight="$bold">
                            ST
                        </Text>
                    </HStack>

                    {/* Filas */}
                    {productos.map((item, idx) => (
                        <HStack
                            key={item.id}
                            py="$2"
                            borderBottomWidth={idx === productos.length - 1 ? 0 : "$1"}
                            borderBottomColor="#e2e8f0"
                            alignItems="center"
                        >
                            <Text flex={1} textAlign="center">
                                {item.nombre}
                            </Text>
                            <Text flex={1} textAlign="center">
                                {item.talla}
                            </Text>
                            <Text flex={1} textAlign="center">
                                {item.stock}
                            </Text>

                            <Box flex={1} alignItems="center">
                                {item.stock === 0 ? (
                                    <Badge bg="red" borderRadius="$full">
                                        <BadgeIcon as={XCircle} mr="$1" />
                                        <BadgeText color="white">Agotado</BadgeText>
                                    </Badge>
                                ) : (
                                    <Button
                                        size="sm"
                                        bg="#0a4a75"
                                        borderRadius="$full"
                                        onPress={() => agregarAlCarrito(item)}
                                    >
                                        <ButtonIcon as={ShoppingBag} mr="$1" />
                                        <ButtonText>Agregar</ButtonText>
                                    </Button>
                                )}
                            </Box>
                        </HStack>
                    ))}
                </Card>
            </ScrollView>

            {/* 🔹 Modal del carrito */}
            <Modal isOpen={mostrarCarrito} onClose={() => setMostrarCarrito(false)}>
                <ModalBackdrop />
                <ModalContent>
                    <ModalHeader>
                        <Text fontWeight="$bold" fontSize="$lg">
                            Productos en el carrito
                        </Text>
                        <ModalCloseButton />
                    </ModalHeader>

                    <ModalBody>
                        {carrito.length === 0 ? (
                            <Center py="$5">
                                <Text color="$coolGray600">Tu carrito está vacío.</Text>
                            </Center>
                        ) : (
                            <ScrollView>
                                {carrito.map((item, index) => (
                                    <HStack
                                        key={index}
                                        py="$2"
                                        borderBottomWidth={index === carrito.length - 1 ? 0 : "$1"}
                                        borderBottomColor="$coolGray200"
                                        alignItems="center"
                                    >
                                        <Image
                                            source={{ uri: item.imagen }}
                                            alt={item.nombre}
                                            style={{ width: 60, height: 60, borderRadius: 8 }}
                                        />
                                        <VStack flex={1} pl="$3">
                                            <Text fontWeight="$bold">{item.nombre}</Text>
                                            <Text color="$coolGray600">Talla: {item.talla}</Text>
                                        </VStack>
                                    </HStack>
                                ))}
                            </ScrollView>
                        )}
                    </ModalBody>

                    <ModalFooter>
                        <Button
                            bg="#0a4a75"
                            borderRadius="$lg"
                            onPress={() => setMostrarCarrito(false)}
                        >
                            <ButtonText>Cerrar</ButtonText>
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </Box>
    );

};

export default DisplayScreen;
