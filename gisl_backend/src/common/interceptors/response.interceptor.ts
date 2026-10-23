import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  StreamableFile,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseModel } from './response.js';

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ResponseModel<T> | StreamableFile>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ResponseModel<T> | StreamableFile> {
    return next.handle().pipe(
      map((res) => {
        // File downloads (CV, CSV export) must reach the client untouched
        if (res instanceof ResponseModel || res instanceof StreamableFile) {
          return res;
        }

        if (res && typeof res === 'object' && 'message' in res && 'data' in res) {
          return new ResponseModel(true, res.data, res.message, null);
        }

        if (res && typeof res === 'object' && 'message' in res && Object.keys(res).length === 1) {
          return new ResponseModel(true, null, res.message, null);
        }

        return new ResponseModel(true, res ?? null, 'Success', null);
      }),
    );
  }
}
