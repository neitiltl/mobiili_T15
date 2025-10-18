
import { Appbar, PaperProvider } from 'react-native-paper';
import OstosLista from './OstosLista';


export default function App() {
  return (
    <PaperProvider>

      <Appbar.Header elevated>
        <Appbar.Content
          title="Ostoslista"
          titleStyle={{ textAlign: "center" }} />
      </Appbar.Header>

      <OstosLista />

    </PaperProvider>
  );
}