// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  */

// // App.js
// import React, { useState } from 'react';
// import { StyleSheet, View } from 'react-native';

// import HomePage from './src/components/HomePage';
// import BottomNav from './src/components/BottomNav';
// import Update from './src/components/Update';
// import Approval from './src/components/Approval';
// import Profile from './src/components/Profile';
// import Home from './src/components/Home';
// import Add from './src/components/Add';
// import PersonalDetails from './src/components/PersonalDetails';
// import EducationDetails from './src/components/EducationDetails';
// import BankDetails from './src/components/BankDetails';
// import ChangePassword from './src/components/ChangePassword';
// import SelectLanguage from './src/components/SelectLanguage';
// import AppearanceScreen from './src/components/AppearanceScreen';
// import OrdersScreen from './src/components/OrdersScreen';
// import ApplyExpense from './src/components/ApplyExpense';
// import CreateVisit from './src/components/CreateVist';
// import CreateOrder from './src/components/CreateOrder';
// import PaymentEntries from './src/components/PaymentEntries';
// const App = () => {
//   const [activeTab, setActiveTab] = useState('Home');

//   const renderActiveScreen = () => {
//       console.log("Rendering:", activeTab);
//     switch (activeTab) {
//       case 'Home':
//         return <Home />;
//       case 'Updates':
//         return <Update />;
//       case 'Approval':
//         return <Approval />;
//       case 'Profile':
//         return <Profile setActiveTab={setActiveTab} />;
//       case 'PersonalDetails':
//         return <PersonalDetails setActiveTab={setActiveTab} />;
//       case 'EducationDetails':
//         return <EducationDetails setActiveTab={setActiveTab} />;
//       case 'BankDetails':
//         return <BankDetails setActiveTab={setActiveTab} />;
//       case 'ChangePassword':
//         return <ChangePassword setActiveTab={setActiveTab} />;
//       case 'SelectLanguage':
//         return <SelectLanguage setActiveTab={setActiveTab} />;
//       case 'Appearance':
//       return <AppearanceScreen setActiveTab={setActiveTab} />;
//       // case 'Orders':
//       //   return <OrdersScreen setActiveTab={setActiveTab} />;
//       case 'Add':
//         return (
//           <Add
//             onClose={() => setActiveTab('Home')}
//             setActiveTab={setActiveTab}
//           />
//         );
//       case 'ApplyExpense':
//         return (
//           <ApplyExpense
//             onCancel={() => setActiveTab('ApplyExpense')}
//             onApply={() => setActiveTab('ApplyExpense')}
//           />
//         );
//        case 'CreateVisit':
//         return <CreateVisit onClose={() => setActiveTab('Home')} />;
//       case 'CreateOrder':
//         return <CreateOrder onClose={() => setActiveTab('Home')} />;
//       case 'PaymentEntries':
//         return <PaymentEntries onClose={() => setActiveTab('Home')} />;
//       default:
//         return <Home />; // Fixed: Return Home component as default
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.content}>{renderActiveScreen()}</View>
//       <BottomNav
//         active={activeTab}
//         setActive={setActiveTab}
//         onAddPress={() => setActiveTab('Add')}
//       />
//     </View>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   content: {
//     flex: 1,
//   },
// });





// App.js
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import BottomNav from './src/components/BottomNav';
import Update from './src/components/Update';
import Approval from './src/components/Approval';
import Profile from './src/components/Profile';
import Home from './src/components/Home';
import Add from './src/components/Add';
import PersonalDetails from './src/components/PersonalDetails';
import EducationDetails from './src/components/EducationDetails';
import BankDetails from './src/components/BankDetails';
import ChangePassword from './src/components/ChangePassword';
import SelectLanguage from './src/components/SelectLanguage';
import AppearanceScreen from './src/components/AppearanceScreen';
// import OrdersScreen from './src/components/OrdersScreen';
import ApplyExpense from './src/components/ApplyExpense';

// Fix the import - ensure the filename is correct
// If the file is actually named CreateVist.js, rename it to CreateVisit.js
import CreateVisit from './src/components/CreateVisit'; // Fixed: Should be CreateVisit, not CreateVist
import CreateOrder from './src/components/CreateOrder';
import PaymentEntries from './src/components/PaymentEntries';
import ApplyLeave from './src/components/ApplyLeave';
import OrdersScreen from './src/components/OrdersScreen';

const App = () => {
  const [activeTab, setActiveTab] = useState('Home');

  // Define which screens should show the bottom navigation
  const screensWithBottomNav = ['Home', 'Updates', 'Approval', 'Profile'];
  const shouldShowBottomNav = screensWithBottomNav.includes(activeTab);

  const renderActiveScreen = () => {
    console.log("Rendering:", activeTab);
    
    switch (activeTab) {
      case 'Home':
        return <Home />;
      
      case 'Updates':
        return <Update />;
      
      case 'Approval':
        return <Approval />;
      
      case 'Profile':
        return <Profile setActiveTab={setActiveTab} />;
      
      // Profile sub-pages
      case 'PersonalDetails':
        return <PersonalDetails setActiveTab={setActiveTab} />;
      
      case 'EducationDetails':
        return <EducationDetails setActiveTab={setActiveTab} />;
      
      case 'BankDetails':
        return <BankDetails setActiveTab={setActiveTab} />;
      
      case 'ChangePassword':
        return <ChangePassword setActiveTab={setActiveTab} />;
      
      case 'SelectLanguage':
        return <SelectLanguage setActiveTab={setActiveTab} />;
      
      case 'Appearance':
        return <AppearanceScreen setActiveTab={setActiveTab} />;
       case 'OrderScreen':
        return <OrdersScreen setActiveTab={setActiveTab} />;
      
      // Modal/Overlay screens
      case 'Add':
        return (
          <Add
            onClose={() => setActiveTab('Home')}
            setActiveTab={setActiveTab}
          />
        );
      
      case 'ApplyExpense':
        return (
          <ApplyExpense
            onCancel={() => setActiveTab('Home')}
            onApply={() => setActiveTab('Home')}
          />
        );
       case 'ApplyLeave':
        return <ApplyLeave onClose={() => setActiveTab('Home')} />;
      
      case 'CreateVisit':
        return <CreateVisit onClose={() => setActiveTab('Home')} />;
      
      case 'CreateOrder':
        return <CreateOrder onClose={() => setActiveTab('Home')} />;
      
      case 'PaymentEntries':
        return <PaymentEntries onClose={() => setActiveTab('Home')} />;
      
      
      default:
        return <Home />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {renderActiveScreen()}
      </View>
      
      {shouldShowBottomNav && (
        <BottomNav
          active={activeTab}
          setActive={setActiveTab}
          onAddPress={() => setActiveTab('Add')}
        />
      )}
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
});