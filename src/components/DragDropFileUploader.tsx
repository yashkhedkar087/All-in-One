import React, { useCallback, useState } from 'react';
import { Upload, X } from 'lucide-react';

interface FileItem {
  file: File;
  id: string;
}

interface DragDropFileUploaderProps {
  files: FileItem[];
  onFilesAdd: (files: File[]) => void;
  onFileRemove: (id: string) => void;
  onFileReorder?: (files: FileItem[]) => void;
  multiple?: boolean;
  accept?: string;
  maxSize?: number;
}

export const DragDropFileUploader: React.FC<DragDropFileUploaderProps> = ({
  files,
  onFilesAdd,
  onFileRemove,
  onFileReorder,
  multiple = true,
  accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx',
  maxSize = 100 * 1024 * 1024,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const droppedFiles = Array.from(e.dataTransfer.files);
      const validFiles = droppedFiles.filter((f) => f.size <= maxSize);

      if (!multiple && validFiles.length > 0) {
        onFilesAdd([validFiles[0]]);
      } else {
        onFilesAdd(validFiles);
      }
    },
    [multiple, maxSize, onFilesAdd]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        const selectedFiles = Array.from(e.target.files);
        onFilesAdd(selectedFiles);
      }
    },
    [onFilesAdd]
  );

  const handleDragStart = (id: string) => {
    setDraggedItem(id);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleReorder = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedItem || !onFileReorder) return;

    const draggedIndex = files.findIndex((f) => f.id === draggedItem);
    const targetIndex = files.findIndex((f) => f.id === targetId);

    if (draggedIndex !== targetIndex) {
      const newFiles = [...files];
      [newFiles[draggedIndex], newFiles[targetIndex]] = [newFiles[targetIndex], newFiles[draggedIndex]];
      onFileReorder(newFiles);
    }
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 bg-slate-50 hover:border-emerald-400'
        }`}
      >
        <Upload className="w-12 h-12 mx-auto text-slate-400 mb-3" />
        <p className="text-slate-900 font-medium mb-1">Drag & drop files here</p>
        <p className="text-sm text-slate-600 mb-4">or</p>
        <label className="inline-block">
          <input
            type="file"
            multiple={multiple}
            accept={accept}
            onChange={handleFileInput}
            className="hidden"
          />
          <span className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer transition-colors inline-block font-medium">
            Browse Files
          </span>
        </label>
        <p className="text-xs text-slate-500 mt-3">Max size: {(maxSize / 1024 / 1024).toFixed(0)}MB</p>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-900">Selected Files ({files.length})</p>
          {files.map((item, index) => (
            <div
              key={item.id}
              draggable={onFileReorder && files.length > 1}
              onDragStart={() => handleDragStart(item.id)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => handleReorder(e, item.id)}
              className={`flex items-center justify-between p-3 bg-white rounded-lg border ${
                draggedItem === item.id ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'
              } ${onFileReorder && files.length > 1 ? 'cursor-move' : ''}`}
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">{index + 1}. {item.file.name}</p>
                <p className="text-xs text-slate-500">
                  {(item.file.size / 1024).toFixed(2)}KB
                </p>
              </div>
              <button
                onClick={() => onFileRemove(item.id)}
                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
