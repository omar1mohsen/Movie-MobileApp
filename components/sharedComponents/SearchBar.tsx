import { icons } from '@/constants/icons';
import React from 'react';
import { Image, TextInput, View } from 'react-native';

interface SearchBarProps {
    value?:string;
    placeholder:string;
    onPress?:()=>void;
    onChange?:(text:string)=>void;
}

const SearchBar = ({value,onPress,placeholder,onChange}:SearchBarProps) => {
  return (
    <View className='flex-row gap-2 items-center bg-dark-200 px-5 rounded-full py-3 sm:py-4'>
      <Image source={icons.search} className='siz-5' resizeMode='contain' tintColor="#ab8bff" />
      <TextInput 
        placeholder={placeholder}
        onPress={onPress}
        onChangeText={onChange}
        value={value}
        className='text-white flex-1'
        placeholderTextColor="#ab8bff"
      />
    </View>
  )
}

export default SearchBar