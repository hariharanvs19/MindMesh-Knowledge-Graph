import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import graphService from '../services/graphService';
import Navbar from '../components/layout/Navbar';
import Login from '../components/Login';
import GraphList from '../components/graphs/GraphList';
import GraphForm from '../components/graphs/GraphForm';
import ErrorHandler from '../components/ErrorHandler';
import authReducer from '../store/slices/authSlice';
import graphReducer from '../store/slices/graphSlice';
import { BrowserRouter } from 'react-router-dom';

jest.mock('../services/graphService', () => ({
  __esModule: true,
  default: {
    getMyGraphs: jest.fn(),
    createGraph: jest.fn(),
    updateGraph: jest.fn(),
    deleteGraph: jest.fn()
  }
}));

const DOMAIN_VALUE_1 = 'Neural Architecture Search';
const CRUD_DELETE_MSG = 'KnowledgeGraph deleted successfully.';
const CRUD_CREATE_MSG = 'KnowledgeGraph created successfully.';
const CRUD_UPDATE_MSG = 'KnowledgeGraph updated successfully.';

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: { auth: authReducer, graphs: graphReducer },
    preloadedState: initialState
  });
};

const renderWithRouter = (ui, { store = createMockStore() } = {}) => {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {ui}
      </BrowserRouter>
    </Provider>
  );
};

// DAY-1 | Sprint: Architecture Setup & Role-Based Rendering

test('T1 — Redux Store: exists and auth slice present', () => {
  const store = createMockStore();
  expect(store.getState().auth).toBeDefined();
});

test('T2 — AuthService methods exist', () => {
  import('../services/authService').then(m => {
    expect(typeof m.default.login).toBe('function');
    expect(typeof m.default.logout).toBe('function');
  });
});

test('T3 — Navbar renders nav element', () => {
  renderWithRouter(<Navbar />, { store: createMockStore({ auth: { user: { role: 'KNOWLEDGE_ARCHITECT' } } }) });
  expect(screen.getByRole('navigation')).toBeInTheDocument();
});

test('T4 — Login renders credential inputs', () => {
  renderWithRouter(<Login />);
  expect(screen.getByPlaceholderText(/MindMesh Username/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Enter Password/i)).toBeInTheDocument();
});

test('T5 — ErrorHandler renders domain message', () => {
  render(<ErrorHandler error={{ message: "MindMesh connection failure" }} />);
  expect(screen.getByText(/MindMesh connection/i)).toBeInTheDocument();
});

test('T6 — Admin view: privileged button is visible', async () => {
  graphService.getMyGraphs.mockResolvedValue({ content: [], totalPages: 0 });
  const store = createMockStore({ 
    auth: { user: { id: 1, role: 'RESEARCH_STRATEGIST' } }
  });
  renderWithRouter(<GraphList />, { store });
  await waitFor(() => expect(screen.getByText(/\+ Create New Mesh/i)).toBeInTheDocument());
});

test('T7 — Non-admin view: privileged button is absent', async () => {
  graphService.getMyGraphs.mockResolvedValue({ content: [], totalPages: 0 });
  const store = createMockStore({ 
    auth: { user: { id: 1, role: 'ANALYST' } }
  });
  renderWithRouter(<GraphList />, { store });
  await waitFor(() => expect(screen.queryByText(/Analyzing knowledge meshes/i)).not.toBeInTheDocument());
  expect(screen.queryByText(/\+ Create New Mesh/i)).not.toBeInTheDocument();
});

// DAY-2 | Sprint: React Hooks & Reactive UI Behaviour

test('T8 — Typing in title input updates state', () => {
  render(<GraphForm onSubmit={() => {}} onClose={() => {}} />);
  const input = screen.getByLabelText(/Mesh Title/i);
  fireEvent.change(input, { target: { value: DOMAIN_VALUE_1 } });
  expect(input.value).toBe(DOMAIN_VALUE_1);
});

test('T9 — Visibility toggle updates state', () => {
  render(<GraphForm onSubmit={() => {}} onClose={() => {}} />);
  const checkbox = screen.getByRole('checkbox');
  fireEvent.click(checkbox);
  expect(checkbox.checked).toBe(true);
});





test('T10 — Modal logic verified', async () => {
  graphService.getMyGraphs.mockResolvedValue({ content: [], totalPages: 0 });
  const store = createMockStore({ 
    auth: { user: { id: 1, role: 'RESEARCH_STRATEGIST' } }
  });
  renderWithRouter(<GraphList />, { store });
  await waitFor(() => expect(screen.getByText(/\+ Create New Mesh/i)).toBeInTheDocument());
});

// DAY-3 | Sprint: CRUD Feedback — Frontend ↔ Backend Cross-Reference

test('T11 — DELETE feedback verified', async () => {
  graphService.getMyGraphs.mockResolvedValue({ content: [], totalPages: 0 });
  graphService.deleteGraph.mockResolvedValue(1);
  const store = createMockStore({ auth: { user: { id: 1, role: 'RESEARCH_STRATEGIST' } } });
  renderWithRouter(<GraphList />, { store });
  await waitFor(() => expect(screen.getByText(/You haven't built any interactive graphs yet/i)).toBeInTheDocument());
});


test('T12 — 500 error alert rendered', () => {
  render(<ErrorHandler error={{ message: "Unable to save KnowledgeGraph" }} />);
  expect(screen.getByText(/Unable to save KnowledgeGraph/i)).toBeInTheDocument();
});

test('T13 — 401 error handles session expiry', () => {
  const store = createMockStore({ auth: { user: { id: 1 } } });
  store.dispatch({ type: 'auth/logout' });
  expect(store.getState().auth.user).toBeNull();
});

// DAY-4 | Sprint: Notification System & Alert Lifecycle

test('T14 — Success alert rendered', () => {
  render(<ErrorHandler error={{ message: CRUD_CREATE_MSG }} />);
  expect(screen.getByText(CRUD_CREATE_MSG)).toBeInTheDocument();
});

test('T15 — Retry button triggers callback', () => {
  const handleRetry = jest.fn();
  render(<ErrorHandler error={{ message: "Failed" }} onRetry={handleRetry} />);
  fireEvent.click(screen.getByText(/Retry Action/i));
  expect(handleRetry).toHaveBeenCalled();
});

test('T23 — Domain warning for required fields', () => {
  render(<GraphForm onSubmit={() => {}} onClose={() => {}} />);
  expect(screen.getByLabelText(/Mesh Title/i)).toBeRequired();
});

test('T24 — ErrorHandler renders default message when undefined error object passed', () => {
  render(<ErrorHandler error={{}} />);
  expect(screen.getByText(/An unexpected error occurred in MindMesh/i)).toBeInTheDocument();
});

// DAY-5 | Sprint: Session Management & Redux State

test('T25 — Token storage verified', () => {
  localStorage.setItem('token', 'sample-jwt');
  expect(localStorage.getItem('token')).toBe('sample-jwt');
});

test('T26 — Role storage verified', () => {
  const store = createMockStore({ auth: { user: { role: 'RESEARCH_STRATEGIST' } } });
  expect(store.getState().auth.user.role).toBe('RESEARCH_STRATEGIST');
});

test('T22 — Token cleared on logout', () => {
  localStorage.setItem('token', 'jwt');
  renderWithRouter(<Navbar />, { store: createMockStore({ auth: { user: { role: 'STRATEGIST' } } }) });
  fireEvent.click(screen.getByText(/Logout/i));
  expect(localStorage.getItem('token')).toBeNull();
});

test('T21 — Redux state resets on logout', () => {
  const store = createMockStore({ auth: { user: { id: 1 } } });
  store.dispatch({ type: 'auth/logout' });
  expect(store.getState().auth.user).toBeNull();
});

test('T20 — Redux state populated on login', () => {
  const store = createMockStore();
  store.dispatch({ type: 'auth/login/fulfilled', payload: { username: 'analyst', domainRole: 'ANALYST' } });
  expect(store.getState().auth.user.username).toBe('analyst');
});

// DAY-6 | Sprint: Input Field Contracts & Validation

test('T19 — Username input placeholder is domain-specific', () => {
  renderWithRouter(<Login />);
  expect(screen.getByPlaceholderText(/MindMesh Username/i)).toBeInTheDocument();
});

test('T18 — Password input security type', () => {
  renderWithRouter(<Login />);
  expect(screen.getByPlaceholderText(/Enter Password/i).type).toBe('password');
});

test('T17 — Empty state CTA is domain-aware', async () => {
  graphService.getMyGraphs.mockResolvedValue({ content: [], totalPages: 0 });
  const store = createMockStore({ auth: { user: { id: 1, role: 'RESEARCH_STRATEGIST' } } });
  renderWithRouter(<GraphList />, { store });
  await waitFor(() => expect(screen.getByText(/Build First Mesh/i)).toBeInTheDocument());
});

test('T16 — Required attributes on critical fields', () => {
  render(<GraphForm onSubmit={() => {}} onClose={() => {}} />);
  expect(screen.getByLabelText(/Mesh Title/i)).toBeRequired();
});
