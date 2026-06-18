import React, { useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'
import '../css/components-css/Manual.css'

// Use CDN for worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

import manualPDF from '../assets/Manual_ENG.pdf'

const Manual = () => {
    const [numPages, setNumPages] = useState<number>(0)
    const [pageNumber, setPageNumber] = useState<number>(1)

    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages)
    }

    const goToPrevPage = () => {
        setPageNumber((prev) => Math.max(prev - 1, 1))
    }

    const goToNextPage = () => {
        setPageNumber((prev) => Math.min(prev + 1, numPages))
    }

    return (
        <div className="manual-container">
            <div className="manual-pdf-wrapper">
                <Document file={manualPDF} onLoadSuccess={onDocumentLoadSuccess}>
                    <Page
                        pageNumber={pageNumber}
                        scale={1.8}
                        height={window.innerHeight * 1.0}
                        renderTextLayer={true}
                        renderAnnotationLayer={true}
                    />
                </Document>
            </div>

            <div className="manual-controls">
                <button
                    onClick={goToPrevPage}
                    disabled={pageNumber <= 1}
                    className="manual-button"
                >
                    Previous
                </button>
                <span>
                    Page {pageNumber} of {numPages}
                </span>
                <button
                    onClick={goToNextPage}
                    disabled={pageNumber >= numPages}
                    className="manual-button"
                >
                    Next
                </button>
            </div>
        </div>
    )
}

export default Manual