import { View, Text, Image, SafeAreaView, StyleSheet, Pressable } from 'react-native';
const App = () => {
 return (
 <SafeAreaView style={styles.container}>
 <View style={styles.card}>
 <Image
 style={styles.avatar}
 source={{ uri: 'https://i.pravatar.cc/150?img=9' }}
 />
 <View style={styles.textContainer}>
 <Text style={styles.name}>Анастасия Петрова</Text>
 <Text style={styles.title}>Senior Frontend Developer</Text>
 <Text style={styles.bio}>
 Люблю React Native, пирог с яблоками и имя Ролан. Разрабатываю мобильные
приложения уже 5 лет.
 </Text>
 <View style={styles.skills}>
 <View style={styles.boxSkill}><Text style={styles.textSkill}> UX/UI </Text>
 </View>
 <View style={styles.boxSkill}><Text style={styles.textSkill}> React </Text>
 </View>
 <View style={styles.boxSkill}><Text style={styles.textSkill}> JS </Text>
 </View>
  <View style={styles.boxSkill}><Text style={styles.textSkill}> HTML5 </Text>
 </View>
  <View style={styles.boxSkill}><Text style={styles.textSkill}>TSX</Text>
 </View>
 </View>

 <View style ={styles.boxBtn}>
 <Pressable style={styles.subBtn}>
 <Text style={styles.txtBtn}>позвонить</Text>
 </Pressable>
 <Pressable style={styles.subBtn}>
 <Text style={styles.txtBtn}>написать</Text>
 </Pressable>
 </View>



 </View>
 </View>
 </SafeAreaView>
 );
};
const styles = StyleSheet.create({
  boxBtn:{
    paddingTop: 10,
   width: 'auto',
   flexDirection:'row',
   flexWrap: 'wrap',
   justifyContent: 'center',
   alignItems: 'center',
   gap: 20,
  },
  txtBtn: {
    fontWeight: 500,
    color: '#ffffff',
  },
  subBtn:{
    borderRadius: 20,
    arginTop:20,
    backgroundColor: '#006666',
    paddingVertical: 12,
    paddingHorizontal: 25,
  },
 container: {
 flex: 1,
 justifyContent: 'center',
 alignItems: 'center',
 backgroundColor: '#f0f0f0',
 },
 card: {
   marginHorizontal: 10,
 backgroundColor: 'white',
 borderRadius: 16,
 borderWidth:10,
 borderColor:'#006666',
 padding: 20,
 alignItems: 'center',
 // Тень для iOS
 shadowColor: "#000",
 shadowOffset: { width: 0, height: 2 },
 shadowOpacity: 0.2,
 shadowRadius: 6,
 // Тень для Android
 elevation: 5,
 },
 avatar: {
 width: 100,
 height: 100,
 borderRadius: 50, // Делаем круг
 marginBottom: 16
 },
 name: {
 fontSize: 24,
 fontWeight: 'bold',
 marginBottom: 4,
textAlign: 'center'
 },
 title: {
 fontSize: 16,
 color: '#636363',
 marginBottom: 8,
  textAlign: 'center'
 },
 bio: {
 fontSize: 14,
 color: '#888',
 textAlign: 'center'
 },
 skills:{
   paddingTop: 10,
   width: 'auto',
   flexDirection:'row',
   flexWrap: 'wrap',
   justifyContent: 'center',
   alignItems: 'center',
   gap: 20
 },

 textSkill:{
   fontSize:14,
   fontWeight:600,
   color: '#ffffff'
 },
   boxSkill: {
  borderRadius:20,
  backgroundColor: '#7b7b7bff',
  paddingVertical: 3,
  paddingHorizontal: 5,
  }
});
export default App;
