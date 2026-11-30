import { toast } from 'react-toastify';

interface ApiRequestOptions<TResponse = unknown> {
  method: string;
  url: string;
  successAction: (response: TResponse) => void;
  body?: string | null;
}

interface ApiResponseBase {
  error?: string;
  notice?: string;
}

const apiRequest = <TResponse extends ApiResponseBase = ApiResponseBase>({
  method,
  url,
  successAction,
  body = null,
}: ApiRequestOptions<TResponse>): void => {
  fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body,
  })
    .then((data) => {
      if (data.ok) {
        return data.json() as Promise<TResponse>;
      }
      throw new Error('Network error.');
    })
    .then((response) => {
      if (response.error) {
        toast.error(response.error);
      }
      if (response.notice) {
        toast.success(response.notice);
      }
      successAction(response);
    })
    .catch((err) => {
      console.log('Error: ' + err);
      toast.error('Sorry, an error occurred.');
    });
};

export default apiRequest;
