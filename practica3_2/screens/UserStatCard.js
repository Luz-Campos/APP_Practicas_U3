import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { Box, VStack, Text, Icon } from '@gluestack-ui/themed';
import { Award } from 'lucide-react-native';

const UserStatCard = ({ icon = Award, value = 0, label = 'Logros' }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
    }).start();
  }, []);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Box
        bg="$blue100"
        borderRadius="$xl"
        p="$5"
        shadowColor="$black"
        shadowOffset={{ width: 0, height: 4 }}
        shadowOpacity={0.2}
        shadowRadius={6}
        alignItems="center"
        width={140}
      >
        <Icon as={icon} size="xl" color="$blue600" mb="$2" />
        <Text fontWeight="$bold" size="2xl" color="$blue800">{value}</Text>
        <Text size="sm" color="$textDark600">{label}</Text>
      </Box>
    </Animated.View>
  );
};

export default UserStatCard;
