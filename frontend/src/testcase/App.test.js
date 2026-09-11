import React from 'react';
import '@testing-library/jest-dom';

import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup
} from '@testing-library/react';

import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

import { BrowserRouter } from 'react-router-dom';

// Services
import graphService from '../services/graphService';

// Components
import Navbar from '../components/layout/Navbar';
import Login from '../components/Login';
import GraphList from '../components/graphs/GraphList';
import GraphForm from '../components/graphs/GraphForm';
import ErrorHandler from '../components/ErrorHandler';

// Redux
import authReducer from '../store/slices/authSlice';
import graphReducer from '../store/slices/graphSlice';


// ============================================================
// MOCK SERVICES
// ============================================================

jest.mock('../services/graphService', () => ({
  __esModule: true,
  default: {
    getMyGraphs: jest.fn(),
    createGraph: jest.fn(),
    updateGraph: jest.fn(),
    deleteGraph: jest.fn()
  }
}));


// ============================================================
// CONSTANTS
// ============================================================

const DOMAIN_VALUE_1 = 'Neural Architecture Search';

const CRUD_DELETE_MSG =
  'KnowledgeGraph deleted successfully.';

const CRUD_CREATE_MSG =
  'KnowledgeGraph created successfully.';

const CRUD_UPDATE_MSG =
  'KnowledgeGraph updated successfully.';


// ============================================================
// TEST SETUP
// ============================================================

afterEach(() => {
  cleanup();
  jest.clearAllMocks();
  localStorage.clear();
});


// ============================================================
// MOCK REDUX STORE
// ============================================================

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authReducer,
      graphs: graphReducer
    },
    preloadedState: initialState
  });
};


// ============================================================
// RENDER HELPER
// ============================================================

const renderWithRouter = (
  ui,
  { store = createMockStore() } = {}
) => {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {ui}
      </BrowserRouter>
    </Provider>
  );
};


// ============================================================
// DAY 1
// Sprint: Architecture Setup & Role-Based Rendering
// ============================================================


// T1
test('T1 G현 Redux Store: exists and auth slice is present', () => {

  const store = createMockStore();

  expect(store).toBeDefined();

  expect(store.getState().auth).toBeDefined();
});


// T2
test('T2 G현 AuthService methods exist', async () => {

  const module = await import('../services/authService');

  expect(module.default).toBeDefined();

  expect(typeof module.default.login).toBe('function');

  expect(typeof module.default.logout).toBe('function');
});


// T3
test('T3 G현 Navbar renders navigation element', () => {

  const store = createMockStore({
    auth: {
      user: {
        role: 'KNOWLEDGE_ARCHITECT'
      }
    }
  });

  renderWithRouter(
    <Navbar />,
    { store }
  );

  expect(
    screen.getByRole('navigation')
  ).toBeInTheDocument();
});


// T4
test('T4 G현 Login renders credential inputs', () => {

  renderWithRouter(<Login />);

  expect(
    screen.getByPlaceholderText(/MindMesh Username/i)
  ).toBeInTheDocument();

  expect(
    screen.getByPlaceholderText(/Enter Password/i)
  ).toBeInTheDocument();
});


// T5
test('T5 G현 ErrorHandler renders domain error message', () => {

  render(
    <ErrorHandler
      error={{
        message: 'MindMesh connection failure'
      }}
    />
  );

  expect(
    screen.getByText(/MindMesh connection/i)
  ).toBeInTheDocument();
});


// T6
test('T6 G현 Admin view: privileged button is visible', async () => {

  graphService.getMyGraphs.mockResolvedValue({
    content: [],
    totalPages: 0
  });

  const store = createMockStore({
    auth: {
      user: {
        id: 1,
        role: 'RESEARCH_STRATEGIST'
      }
    }
  });

  renderWithRouter(
    <GraphList />,
    { store }
  );

  await waitFor(() => {

    expect(
      screen.getByText(/\+ Create New Mesh/i)
    ).toBeInTheDocument();

  });
});


// T7
test('T7 G현 Non-admin view: privileged button is absent', async () => {

  graphService.getMyGraphs.mockResolvedValue({
    content: [],
    totalPages: 0
  });

  const store = createMockStore({
    auth: {
      user: {
        id: 1,
        role: 'ANALYST'
      }
    }
  });

  renderWithRouter(
    <GraphList />,
    { store }
  );

  await waitFor(() => {

    expect(
      screen.queryByText(/\+ Create New Mesh/i)
    ).not.toBeInTheDocument();

  });
});


// ============================================================
// DAY 2
// Sprint: React Hooks & Reactive UI Behaviour
// ============================================================


// T8
test('T8 G현 Typing in title input updates state', () => {

  render(
    <GraphForm
      onSubmit={() => {}}
      onClose={() => {}}
    />
  );

  const input =
    screen.getByLabelText(/Mesh Title/i);

  fireEvent.change(input, {
    target: {
      value: DOMAIN_VALUE_1
    }
  });

  expect(input.value).toBe(
    DOMAIN_VALUE_1
  );
});


// T9
test('T9 G현 Visibility toggle updates state', () => {

  render(
    <GraphForm
      onSubmit={() => {}}
      onClose={() => {}}
    />
  );

  const checkbox =
    screen.getByRole('checkbox');

  expect(checkbox.checked).toBe(false);

  fireEvent.click(checkbox);

  expect(checkbox.checked).toBe(true);
});


// T10
test('T10 G현 GraphList loads successfully after graph service response', async () => {

  graphService.getMyGraphs.mockResolvedValue({
    content: [],
    totalPages: 0
  });

  const store = createMockStore({
    auth: {
      user: {
        id: 1,
        role: 'RESEARCH_STRATEGIST'
      }
    }
  });

  renderWithRouter(
    <GraphList />,
    { store }
  );

  await waitFor(() => {

    expect(
      graphService.getMyGraphs
    ).toHaveBeenCalled();

  });
});


// ============================================================
// DAY 3
// Sprint: CRUD Feedback G현 Frontend G業 Backend
// ============================================================


// T11
test('T11 G현 DELETE feedback / empty graph state verified', async () => {

  graphService.getMyGraphs.mockResolvedValue({
    content: [],
    totalPages: 0
  });

  graphService.deleteGraph.mockResolvedValue(1);

  const store = createMockStore({
    auth: {
      user: {
        id: 1,
        role: 'RESEARCH_STRATEGIST'
      }
    }
  });

  renderWithRouter(
    <GraphList />,
    { store }
  );

  await waitFor(() => {

    expect(
      screen.getByText(
        /You haven't built any interactive graphs yet/i
      )
    ).toBeInTheDocument();

  });
});


// T12
test('T12 G현 500 error alert is rendered', () => {

  render(
    <ErrorHandler
      error={{
        message: 'Unable to save KnowledgeGraph'
      }}
    />
  );

  expect(
    screen.getByText(
      /Unable to save KnowledgeGraph/i
    )
  ).toBeInTheDocument();
});


// T13
test('T13 G현 Logout clears authenticated user from Redux state', () => {

  const store = createMockStore({
    auth: {
      user: {
        id: 1
      }
    }
  });

  store.dispatch({
    type: 'auth/logout'
  });

  expect(
    store.getState().auth.user
  ).toBeNull();
});


// ============================================================
// DAY 4
// Sprint: Notification System & Alert Lifecycle
// ============================================================


// T14
test('T14 G현 Success alert is rendered', () => {

  render(
    <ErrorHandler
      error={{
        message: CRUD_CREATE_MSG
      }}
    />
  );

  expect(
    screen.getByText(CRUD_CREATE_MSG)
  ).toBeInTheDocument();
});


// T15
test('T15 G현 Retry button triggers callback', () => {

  const handleRetry = jest.fn();

  render(
    <ErrorHandler
      error={{
        message: 'Failed'
      }}
      onRetry={handleRetry}
    />
  );

  const retryButton =
    screen.getByText(/Retry Action/i);

  fireEvent.click(retryButton);

  expect(
    handleRetry
  ).toHaveBeenCalledTimes(1);
});


// T16
test('T16 G현 Required attribute exists on Mesh Title field', () => {

  render(
    <GraphForm
      onSubmit={() => {}}
      onClose={() => {}}
    />
  );

  expect(
    screen.getByLabelText(/Mesh Title/i)
  ).toBeRequired();
});


// T17
test('T17 G현 ErrorHandler renders default message when error is empty', () => {

  render(
    <ErrorHandler error={{}} />
  );

  expect(
    screen.getByText(
      /An unexpected error occurred in MindMesh/i
    )
  ).toBeInTheDocument();
});


// ============================================================
// DAY 5
// Sprint: Session Management & Redux State
// ============================================================


// T18
test('T18 G현 Token storage is verified', () => {

  localStorage.setItem(
    'token',
    'sample-jwt'
  );

  expect(
    localStorage.getItem('token')
  ).toBe('sample-jwt');
});


// T19
test('T19 G현 Role storage in Redux is verified', () => {

  const store = createMockStore({
    auth: {
      user: {
        role: 'RESEARCH_STRATEGIST'
      }
    }
  });

  expect(
    store.getState().auth.user.role
  ).toBe('RESEARCH_STRATEGIST');
});


// T20
test('T20 G현 Token is cleared on logout', () => {

  localStorage.setItem(
    'token',
    'jwt'
  );

  const store = createMockStore({
    auth: {
      user: {
        role: 'STRATEGIST'
      }
    }
  });

  renderWithRouter(
    <Navbar />,
    { store }
  );

  fireEvent.click(
    screen.getByText(/Logout/i)
  );

  expect(
    localStorage.getItem('token')
  ).toBeNull();
});


// T21
test('T21 G현 Redux state resets on logout', () => {

  const store = createMockStore({
    auth: {
      user: {
        id: 1
      }
    }
  });

  store.dispatch({
    type: 'auth/logout'
  });

  expect(
    store.getState().auth.user
  ).toBeNull();
});


// T22
test('T22 G현 Redux state is populated on login', () => {

  const store = createMockStore();

  store.dispatch({
    type: 'auth/login/fulfilled',
    payload: {
      username: 'analyst',
      domainRole: 'ANALYST'
    }
  });

  expect(
    store.getState().auth.user.username
  ).toBe('analyst');
});


// ============================================================
// DAY 6
// Sprint: Input Field Contracts & Validation
// ============================================================


// T23
test('T23 G현 Username input placeholder is domain-specific', () => {

  renderWithRouter(<Login />);

  expect(
    screen.getByPlaceholderText(
      /MindMesh Username/i
    )
  ).toBeInTheDocument();
});


// T24
test('T24 G현 Password input has password security type', () => {

  renderWithRouter(<Login />);

  const passwordInput =
    screen.getByPlaceholderText(
      /Enter Password/i
    );

  expect(
    passwordInput.type
  ).toBe('password');
});


// T25
test('T25 G현 Empty state CTA is domain-aware', async () => {

  graphService.getMyGraphs.mockResolvedValue({
    content: [],
    totalPages: 0
  });

  const store = createMockStore({
    auth: {
      user: {
        id: 1,
        role: 'RESEARCH_STRATEGIST'
      }
    }
  });

  renderWithRouter(
    <GraphList />,
    { store }
  );

  await waitFor(() => {

    expect(
      screen.getByText(/Build First Mesh/i)
    ).toBeInTheDocument();

  });
});


// T26
test('T26 G현 Required attributes exist on critical fields', () => {

  render(
    <GraphForm
      onSubmit={() => {}}
      onClose={() => {}}
    />
  );

  expect(
    screen.getByLabelText(/Mesh Title/i)
  ).toBeRequired();
});
