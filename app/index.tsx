import { Redirect } from 'expo-router';
import { LogBox } from 'react-native';

LogBox.ignoreLogs([
  'props.pointerEvents is deprecated',
]);
export default function Index() {
  return <Redirect href="/(pages)/home" />;
}