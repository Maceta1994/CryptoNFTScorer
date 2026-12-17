// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoNFTScorer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoNFTScorer/i);
    expect(titleElement).toBeInTheDocument();
});
