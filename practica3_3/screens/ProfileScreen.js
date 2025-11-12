import React, { useState, useRef } from 'react';
import { Box, VStack, HStack, Text, Avatar, AvatarImage, AvatarFallbackText, ScrollView, Icon, Button, Image, Pressable, FlatList, Divider,
  Center, AlertDialog, AlertDialogBackdrop, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogBody
} from '@gluestack-ui/themed';
import { Heart, Eye, ArrowUpRight, MapPin, ImageIcon } from 'lucide-react-native';
import { Animated } from 'react-native';
import UserStatCard from './UserStatCard';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const IconButton = ({ icon, onPress }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{ transform: [{ scale }] }}
      bg="$blue600"
      borderRadius={9999}
      px="$10"
      py="$3"
      shadowColor="$black"
      shadowOffset={{ width: 0, height: 2 }}
      shadowOpacity={0.2}
      shadowRadius={4}
    >
      <HStack alignItems="center" justifyContent="center">
        <Icon as={icon} size="lg" color="$white" />
      </HStack>
    </AnimatedPressable>
  );
};

const ProfileScreen = () => {
  const user = {
    name: 'Luz Campos',
    title: 'Engineer',
    location: 'Aguascalientes, MX',
    following: 100,
    followers: 1500,
    avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbw1UaxipND_RCM07t0-GNI_aQVyfQ8wNIJi4M4RlXtsFRLI-sZDkFTXMpPw7fK6puzPk&usqp=CAU',
  };

  const [likes, setLikes] = useState(200);
  const [dialogType, setDialogType] = useState(null);
  const [showDialog, setShowDialog] = useState(false);

  const galleryImages = [
    { id: 1, url: 'https://images.unsplash.com/photo-1508062878650-88b52897f298?auto=format&fit=crop&q=60&w=400' },
    { id: 2, url: 'https://images.unsplash.com/photo-1433832597046-4f10e10ac764?auto=format&fit=crop&q=60&w=400' },
    { id: 3, url: 'https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?auto=format&fit=crop&q=60&w=400' },
    { id: 4, url: 'https://images.unsplash.com/photo-1534237710431-e2fc698436d0?auto=format&fit=crop&q=60&w=400' },
    { id: 5, url: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=60&w=400' },
  ];

  const openDialog = (type) => {
    if (type === 'like') {
      setLikes((prev) => prev + 1);
    }
    setDialogType(type);
    setShowDialog(true);
  };

  const getDialogContent = () => {
    switch (dialogType) {
      case 'share':
        return { title: 'Perfil compartido', message: 'El perfil se ha compartido correctamente. Gracias por apoyar mi trabajo.', };
      case 'like':
        return { title: 'Gracias por tu like', message: '❤️ Tu apoyo significa mucho ❤️', };
      case 'more':
        return { title: 'Sobre mí', message: 'Soy Luz Campos, ingeniera enfocada en desarrollo móvil y backend. Me gusta crear aplicaciones funcionales, bien estructuradas y con un diseño claro. Vivo en Aguascalientes y disfruto aprender cosas nuevas todos los días.', };
      default:
        return { title: '', message: '' };
    }
  };

  const GalleryItem = ({ imageUrl }) => (
    <Pressable onPress={() => console.log('Imagen presionada')}>
      <Image
        source={{ uri: imageUrl }}
        alt="Galería"
        borderRadius="$md"
        size="xl"
        style={{ width: 150, height: 300, marginRight: 12 }}
        resizeMode="cover"
      />
    </Pressable>
  );

  return (
    <ScrollView bg="$blue50" flex={1} safeAreaTop>
      {/* Avatar */}
      <Center mt="$6">
        <Avatar style={{ width: 160, height: 160 }}>
          <AvatarFallbackText>{user.name[0]}</AvatarFallbackText>
          <AvatarImage source={{ uri: user.avatarUrl }} alt="Avatar" />
        </Avatar>
        <Text fontWeight="$bold" size="xl" mt="$3">{user.name}</Text>
        <Text size="sm" color="$textDark500">{user.title}</Text>
        <HStack alignItems="center" mt="$1">
          <Icon as={MapPin} size="sm" mr="$1" color="$textDark500" />
          <Text size="sm" color="$textDark500">{user.location}</Text>
        </HStack>
      </Center>

      {/* Estadísticas */}
      <HStack justifyContent="space-around" px="$4" py="$4">
        <VStack alignItems="center">
          <Text fontWeight="$bold" size="lg">{user.following}</Text>
          <Text size="sm" color="$textDark500">Siguiendo</Text>
        </VStack>
        <VStack alignItems="center">
          <Text fontWeight="$bold" size="lg">{user.followers}</Text>
          <Text size="sm" color="$textDark500">Seguidores</Text>
        </VStack>
        <VStack alignItems="center">
          <HStack alignItems="center">
            <Text fontWeight="$bold" size="lg" mr="$1">{likes}</Text>
            <Icon as={Heart} size="sm" color="$red500" />
          </HStack>
          <Text size="sm" color="$textDark500">Likes</Text>
        </VStack>
      </HStack>

      {/* Tarjetas de estadísticas */}
      <HStack justifyContent="space-around" px="$4" py="$2">
        <UserStatCard value={12} label="Proyectos" />
        <UserStatCard value={3} label="Certificaciones" />
      </HStack>

      {/* Íconos */}
      <HStack justifyContent="space-around" px="$4" py="$2">
        <IconButton icon={ArrowUpRight} onPress={() => openDialog('share')} />
        <IconButton icon={Heart} onPress={() => openDialog('like')} />
        <IconButton icon={Eye} onPress={() => openDialog('more')} />
      </HStack>

      <Divider my="$2" />

      {/* Galería */}
      <Box px="$4" py="$2">
        <HStack alignItems="center" mb="$2">
          <Icon as={ImageIcon} size="sm" mr="$2" color="$textDark500" />
          <Text fontWeight="$bold" size="md">Galería</Text>
        </HStack>
        <FlatList
          horizontal
          data={galleryImages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <GalleryItem imageUrl={item.url} />}
          showsHorizontalScrollIndicator={false}
        />
      </Box>

      {/* AlertDialog */}
      <AlertDialog isOpen={showDialog} onClose={() => setShowDialog(false)}>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogHeader>
            <Text fontWeight="$bold">{getDialogContent().title}</Text>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Text>{getDialogContent().message}</Text>
          </AlertDialogBody>
          <AlertDialogFooter>
            <Button onPress={() => setShowDialog(false)} mt="$2">
              <Text color="$white">Cerrar</Text>
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ScrollView>
  );
};

export default ProfileScreen;
