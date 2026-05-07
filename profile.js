import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { saveUser } from './database';

export default function Profile({ user, onBack, onUpdateUser }) {
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState(user?.address || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [description, setDescription] = useState(user?.description || '');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setAddress(user.address || '');
      setAvatarUrl(user.avatarUrl || '');
      setDescription(user.description || '');
    }
  }, [user]);

  const handleSave = () => {
    const updatedUser = {
      ...user,
      name,
      email,
      address,
      avatarUrl,
      description,
    };

    // Lưu vào database runtime
    saveUser(updatedUser);
    
    // Cập nhật state ở App.js
    if (onUpdateUser) {
      onUpdateUser(updatedUser);
    }

    Alert.alert("Thông báo", "Đã lưu thông tin người dùng thành công (Bộ nhớ tạm)");
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: 'white', paddingTop: 50 }}>
      {/* Top Header */}
      <View style={{ padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 32, fontWeight: 'bold' }}>{name || 'Bạn'}!</Text>
        <View style={{ width: 60, height: 60, borderWidth: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 30 }}>🖼️</Text>
        </View>
      </View>

      {/* Form nhập liệu */}
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 16 }}>Name</Text>
        <TextInput 
          style={{ borderWidth: 1, height: 45, padding: 10, marginTop: 5 }} 
          value={name} 
          onChangeText={setName}
        />

        <Text style={{ fontSize: 16, marginTop: 15 }}>Email</Text>
        <TextInput 
          style={{ borderWidth: 1, height: 45, padding: 10, marginTop: 5, backgroundColor: '#eee' }} 
          editable={false}
          value={email} 
        />

        <Text style={{ fontSize: 16, marginTop: 15 }}>Address</Text>
        <TextInput 
          style={{ borderWidth: 1, height: 45, padding: 10, marginTop: 5 }} 
          placeholder="Your Address" 
          value={address}
          onChangeText={setAddress}
        />

        <Text style={{ fontSize: 16, marginTop: 15 }}>Avatar URL</Text>
        <TextInput 
          style={{ borderWidth: 1, height: 45, padding: 10, marginTop: 5 }} 
          placeholder="https://example.com/photo.jpg" 
          value={avatarUrl}
          onChangeText={setAvatarUrl}
        />

        <Text style={{ fontSize: 16, marginTop: 15 }}>Description</Text>
        <TextInput 
          style={{ borderWidth: 1, height: 100, padding: 10, marginTop: 5, textAlignVertical: 'top' }} 
          multiline
          placeholder="Tell us about yourself..." 
          value={description}
          onChangeText={setDescription}
        />

        <TouchableOpacity 
          onPress={handleSave}
          style={{ backgroundColor: '#007bff', width: 150, height: 50, marginTop: 30, justifyContent: 'center', alignItems: 'center' }}
        >
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onBack} style={{ marginTop: 20 }}>
          <Text style={{ color: '#007bff' }}>Trở về Home</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

