Router
Lifting State :
To share state of siblings components via their parent component
Moves the state to the commun parent, pass it as props to children
/!\ Parent and all of its children will be re rendered /!\
Memoization might be considered to avoid rerending

useContext to share states between pages
create a context file
contains the statge to manage and its helper function (add, remove etc...)
returns the context.Provider with value={state, helper functions}
and children to hydrate